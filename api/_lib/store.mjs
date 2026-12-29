import { neon } from '@neondatabase/serverless';
import { publicPlace, resolvePlace } from '../../dist/maplink.js';
import { forget, memo } from './memo.mjs';
import { applyTextFixes, isRetired } from './text-fixes.mjs';

let client;

function sql() {
  if (client) return client;
  if (!process.env.DATABASE_URL) throw new Error('database not configured');
  client = neon(process.env.DATABASE_URL);
  return client;
}

// Só para testes: substitui o cliente do banco por um simulado.
export function useClientForTests(fake) {
  client = fake;
}

function decode(row) {
  return typeof row.story === 'string' ? JSON.parse(row.story) : row.story;
}

// Versão pública: local aproximado sai arredondado e sem Street View/endereço (ver dist/maplink.js).
function decodePublic(row) {
  const story = applyTextFixes(decode(row));
  return { ...story, place: publicPlace(resolvePlace(story.slug, story.place)) };
}

// Prazos do cache em memória (api/_lib/memo.mjs). Somados ao cache da CDN (PUBLIC_CACHE), uma publicação
// aparece no site em até cerca de 15 minutos.
const CATALOG_TTL = 5 * 60_000;
const COMMENTS_TTL = 2 * 60_000;
const json = value => typeof value === 'string' ? JSON.parse(value) : value;

// Catálogo leve das histórias publicadas: só o que listas, mapa, sitemap e páginas de lugar usam (sem o texto
// completo, as fontes e os links), para reduzir a transferência do banco. A página do dossiê usa storyBySlug.
export function publicStories() {
  return memo('catalog', CATALOG_TTL, async () => {
    const rows = await sql()`SELECT slug, story->>'classification' AS classification, story->'place' AS place,
      story->>'publishedAt' AS published_at, story->>'updatedAt' AS updated_at,
      jsonb_build_object(
        'pt', jsonb_build_object('title', story#>'{translations,pt,title}', 'summary', story#>'{translations,pt,summary}'),
        'en', jsonb_build_object('title', story#>'{translations,en,title}', 'summary', story#>'{translations,en,summary}'),
        'es', jsonb_build_object('title', story#>'{translations,es,title}', 'summary', story#>'{translations,es,summary}')) AS translations
      FROM stories WHERE status = 'published' ORDER BY (story->>'publishedAt') DESC, slug`;
    return rows.filter(row => !isRetired(row.slug)).map(row => {
      const place = json(row.place);
      return applyTextFixes({ slug: row.slug, classification: row.classification, publishedAt: row.published_at, updatedAt: row.updated_at, translations: json(row.translations), place: publicPlace(resolvePlace(row.slug, place)) }, ['title', 'summary']);
    });
  });
}

export async function storyBySlug(slug, publishedOnly = true) {
  if (!publishedOnly) {
    const rows = await sql()`SELECT story FROM stories WHERE slug = ${slug}`;
    return rows[0] ? decode(rows[0]) : null;
  }
  // Só consulta o texto completo de histórias que estão no catálogo publicado (endereços inexistentes não chegam ao banco).
  if (!(await publicStories()).some(story => story.slug === slug)) return null;
  return memo(`story:${slug}`, CATALOG_TTL, async () => {
    const rows = await sql()`SELECT story FROM stories WHERE slug = ${slug} AND status = 'published'`;
    return rows[0] ? decodePublic(rows[0]) : null;
  });
}

export async function isPublished(slug) {
  return (await publicStories()).some(story => story.slug === slug);
}

export async function allStories() {
  // Mais recentes primeiro: createdAt (definido pelo servidor ao criar); histórias antigas sem ele vêm depois, por data de publicação.
  return (await sql()`SELECT story FROM stories ORDER BY (story->>'createdAt') DESC NULLS LAST, (story->>'publishedAt') DESC, slug`).map(decode);
}

export async function saveStory(story) {
  // createdAt é do servidor: vale a data da criação; numa edição, preserva a original (ou continua ausente).
  const { createdAt, ...fields } = story;
  const created = { ...fields, createdAt: new Date().toISOString() };
  await sql()`INSERT INTO stories (slug, status, story, updated_at) VALUES (${story.slug}, ${story.status}, ${JSON.stringify(created)}::jsonb, now())
    ON CONFLICT (slug) DO UPDATE SET status = EXCLUDED.status, updated_at = now(),
      story = CASE WHEN stories.story ? 'createdAt' THEN (EXCLUDED.story - 'createdAt') || jsonb_build_object('createdAt', stories.story->'createdAt') ELSE EXCLUDED.story - 'createdAt' END`;
  forget();
}

export async function deleteStory(slug) {
  // Os comentários da história são removidos junto (ON DELETE CASCADE).
  const deleted = (await sql()`DELETE FROM stories WHERE slug = ${slug} RETURNING slug`).length > 0;
  forget();
  return deleted;
}

export async function addComment(comment) {
  const rows = await sql()`INSERT INTO comments (slug, author, body, lang) VALUES (${comment.slug}, ${comment.author}, ${comment.body}, ${comment.lang}) RETURNING id`;
  return rows[0].id;
}

export function approvedForStory(slug) {
  return memo(`comments:${slug}`, COMMENTS_TTL, () => sql()`SELECT id, author, body, lang, created_at FROM comments WHERE slug = ${slug} AND status = 'approved' ORDER BY created_at DESC LIMIT 100`);
}

export function approvedRecent() {
  return memo('comments:recent', COMMENTS_TTL, () => sql()`SELECT id, slug, author, body, lang, created_at FROM comments WHERE status = 'approved' ORDER BY created_at DESC LIMIT 300`);
}

export async function allComments() {
  return sql()`SELECT id, slug, author, body, lang, status, created_at FROM comments ORDER BY created_at DESC LIMIT 250`;
}

export async function updateComment(id, status) {
  const changed = (await sql()`UPDATE comments SET status = ${status} WHERE id = ${id} RETURNING id`).length > 0;
  forget('comments:');
  return changed;
}

export async function deleteComment(id) {
  const changed = (await sql()`DELETE FROM comments WHERE id = ${id} RETURNING id`).length > 0;
  forget('comments:');
  return changed;
}

export async function createSession(tokenHash, csrf) {
  await sql()`DELETE FROM admin_sessions WHERE expires_at <= now()`;
  await sql()`INSERT INTO admin_sessions (token_hash, csrf, expires_at) VALUES (${tokenHash}, ${csrf}, now() + interval '12 hours')`;
}

export async function getSession(tokenHash) {
  if (!tokenHash) return null;
  const rows = await sql()`SELECT csrf FROM admin_sessions WHERE token_hash = ${tokenHash} AND expires_at > now()`;
  return rows[0] || null;
}

export async function removeSession(tokenHash) {
  if (tokenHash) await sql()`DELETE FROM admin_sessions WHERE token_hash = ${tokenHash}`;
}

export async function takeRate(key, maximum, seconds) {
  // Limpeza ocasional das janelas expiradas, para a tabela não crescer sem fim.
  if (Math.random() < 0.05) await sql()`DELETE FROM request_limits WHERE reset_at < now() - interval '1 day'`;
  const rows = await sql()`INSERT INTO request_limits (key, count, reset_at) VALUES (${key}, 1, now() + ${seconds} * interval '1 second') ON CONFLICT (key) DO UPDATE SET count = CASE WHEN request_limits.reset_at < now() THEN 1 ELSE request_limits.count + 1 END, reset_at = CASE WHEN request_limits.reset_at < now() THEN now() + ${seconds} * interval '1 second' ELSE request_limits.reset_at END RETURNING count`;
  return Number(rows[0].count) <= maximum;
}
