import assert from 'node:assert/strict';
import test from 'node:test';
import { forget, memo } from '../api/_lib/memo.mjs';
import { archivePage, placePage, groupPlaces, sitemap, storyPage, localitySlugFor } from '../api/_lib/seo.mjs';
import { approvedForStory, isPublished, publicStories, saveStory, storyBySlug, useClientForTests } from '../api/_lib/store.mjs';

const full = {
  slug: 'caso-a', classification: 'documented', publishedAt: '2026-02-01', updatedAt: '2026-03-01',
  place: { city: 'Curitiba', region: 'PR', country: 'Brasil', latitude: -25.4321, longitude: -49.2765, sensitive: true, streetViewUrl: 'https://www.google.com/maps/@x' },
  sources: [{ title: 'Fonte', url: 'https://example.org' }],
  translations: Object.fromEntries(['pt', 'en', 'es'].map(lang => [lang, { title: `Título ${lang}`, summary: `Resumo ${lang}`, body: 'Texto completo.' }])),
};

// Banco simulado: responde conforme o texto da consulta e conta as chamadas.
function fakeDatabase({ fail = false } = {}) {
  const calls = [];
  const sql = (strings, ...values) => {
    const text = strings.join('?');
    calls.push(text);
    if (fail) return Promise.reject(new Error('Your account or project has exceeded the quota'));
    if (text.includes('jsonb_build_object(\n')) return Promise.resolve([{ slug: full.slug, classification: full.classification, place: full.place, published_at: full.publishedAt, updated_at: full.updatedAt, translations: Object.fromEntries(Object.entries(full.translations).map(([lang, copy]) => [lang, { title: copy.title, summary: copy.summary }])) }]);
    if (text.includes('SELECT story FROM stories WHERE slug')) return Promise.resolve(values[0] === full.slug ? [{ story: JSON.stringify(full) }] : []);
    if (text.includes('FROM comments')) return Promise.resolve([{ id: 1, author: 'Ana', body: 'Oi', lang: 'pt' }]);
    return Promise.resolve([]);
  };
  return { sql, calls };
}

test('catalog is fetched once, without full texts, and reused across calls', async () => {
  forget();
  const db = fakeDatabase();
  useClientForTests(db.sql);
  const [first, second] = await Promise.all([publicStories(), publicStories()]);
  await publicStories();
  assert.equal(db.calls.length, 1);
  assert.equal(first, second);
  assert.deepEqual(Object.keys(first[0].translations.pt), ['title', 'summary']);
  assert.equal(first[0].place.precision, 'approximate');
  assert.equal(first[0].place.latitude, -25.43);
  assert.equal(first[0].place.streetViewUrl, undefined);
  assert.equal(first[0].updatedAt, '2026-03-01');
});

test('story pages load one full story; unknown slugs never reach the story query', async () => {
  forget();
  const db = fakeDatabase();
  useClientForTests(db.sql);
  const story = await storyBySlug('caso-a');
  assert.equal(story.translations.pt.body, 'Texto completo.');
  assert.equal(story.sources.length, 1);
  await storyBySlug('caso-a');
  assert.equal(await storyBySlug('nao-existe'), null);
  assert.equal(await isPublished('nao-existe'), false);
  assert.equal(db.calls.filter(text => text.includes('SELECT story FROM stories WHERE slug')).length, 1);
  assert.equal(db.calls.length, 2);
});

test('comments are cached briefly and saving a story clears the cache', async () => {
  forget();
  const db = fakeDatabase();
  useClientForTests(db.sql);
  await approvedForStory('caso-a');
  await approvedForStory('caso-a');
  assert.equal(db.calls.length, 1);
  await publicStories();
  await saveStory({ ...full, status: 'published' });
  await publicStories();
  assert.equal(db.calls.filter(text => text.includes('jsonb_build_object(\n')).length, 2);
});

test('when the database fails, the last good copy is served; with none, the error surfaces', async () => {
  forget();
  const good = fakeDatabase();
  useClientForTests(good.sql);
  const before = await publicStories();
  // O prazo do catálogo vence (horário no futuro) e o banco passa a falhar: a última cópia continua valendo.
  let attempts = 0;
  const value = await memo('catalog', 60_000, () => { attempts++; return Promise.reject(new Error('quota')); }, Date.now() + 3_600_000);
  assert.equal(attempts, 1);
  assert.equal(value, before);
  forget();
  useClientForTests(fakeDatabase({ fail: true }).sql);
  await assert.rejects(publicStories(), /quota/);
});

test('memo expires entries after their time limit', async () => {
  forget();
  let loads = 0;
  const load = async () => ++loads;
  assert.equal(await memo('k', 1000, load, 0), 1);
  assert.equal(await memo('k', 1000, load), 1);
  assert.equal(await memo('k', 1000, load, Date.now() + 2000), 2);
});

test('lists, place pages and sitemap work from the light catalog; the story page from the full story', async () => {
  forget();
  useClientForTests(fakeDatabase().sql);
  const catalog = await publicStories();
  assert.ok(sitemap(catalog).includes('<lastmod>2026-03-01</lastmod>'));
  assert.ok(archivePage(catalog, 'pt').includes('Título pt'));
  assert.ok(placePage(groupPlaces(catalog)[0], 'en', catalog).includes('Título en'));
  const html = storyPage(await storyBySlug('caso-a'), 'es', localitySlugFor(catalog[0], catalog));
  assert.ok(html.includes('Texto completo.'));
  assert.ok(html.includes('https://example.org'));
});
