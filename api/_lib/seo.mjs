import { createHash } from 'node:crypto';
import { plainText, renderMarkdown } from '../../dist/markdown.js';
import { mapLabels, mapLink } from '../../dist/maplink.js';
import { placeLabel, placeName } from '../../dist/place-names.js';
import { commentPolicyNote, contentWarning, EDITOR, footerLinks, mainNav, relatedSection, sitePages, storyCard, storyColophon, storyPath, topicLinks, topicPath, topics, topicsHeading } from '../../dist/site-links.js';
import { topicContent, topicForStory } from './topics.mjs';

export const SITE_URL = 'https://portalnocturna.com.br';

const route = { pt: 'historias', en: 'stories', es: 'historias' };
const locale = { pt: 'pt-BR', en: 'en', es: 'es' };
const labels = {
  pt: { streetView: 'Ver no Street View', googleMaps: 'Ver no Google Maps', approximate: 'Local aproximado', back: 'Voltar ao atlas', place: 'Ver histórias deste lugar e arredores', nearby: 'Histórias próximas', here: 'Neste lugar', classification: 'Classificação', documented: 'Documentado', unverified: 'Relato não verificado', fiction: 'Ficção', sources: 'Fontes', explore: 'Explore mais', exploreNote: 'Estes links ajudam a investigar o contexto; eles não confirmam, por si só, as alegações da história.', privacy: 'Privacidade', footer: 'Sem cadastro. Localização opcional.' },
  en: { streetView: 'Open in Street View', googleMaps: 'Open in Google Maps', approximate: 'Approximate location', back: 'Back to the atlas', place: 'See stories from this place and nearby', nearby: 'Nearby stories', here: 'In this place', classification: 'Classification', documented: 'Documented', unverified: 'Unverified account', fiction: 'Fiction', sources: 'Sources', explore: 'Explore further', exploreNote: 'These links help investigate the context; they do not, by themselves, confirm the story’s claims.', privacy: 'Privacy', footer: 'No account. Location is optional.' },
  es: { streetView: 'Ver en Street View', googleMaps: 'Ver en Google Maps', approximate: 'Ubicación aproximada', back: 'Volver al atlas', place: 'Ver historias de este lugar y alrededores', nearby: 'Historias cercanas', here: 'En este lugar', classification: 'Clasificación', documented: 'Documentado', unverified: 'Relato no verificado', fiction: 'Ficción', sources: 'Fuentes', explore: 'Explora más', exploreNote: 'Estos enlaces ayudan a investigar el contexto; por sí solos no confirman las afirmaciones de la historia.', privacy: 'Privacidad', footer: 'Sin cuenta. Ubicación opcional.' },
};
const resourceType = {
  document: { pt: 'Documento', en: 'Document', es: 'Documento' },
  image: { pt: 'Imagem', en: 'Image', es: 'Imagen' },
  audio: { pt: 'Áudio', en: 'Audio', es: 'Audio' },
  video: { pt: 'Vídeo', en: 'Video', es: 'Vídeo' },
  reading: { pt: 'Leitura', en: 'Reading', es: 'Lectura' },
};
const masthead = { pt: 'ATLAS DO INCOMUM', en: 'ATLAS OF THE UNUSUAL', es: 'ATLAS DE LO INSÓLITO' };
const languageName = { pt: 'Idioma', en: 'Language', es: 'Idioma' };

// Mesmo cabeçalho da página inicial: rótulo e menu suspenso com o idioma atual.
export function languageMenu(lang, pathFor) {
  const options = ['pt', 'en', 'es'].map(code => `<option value="${escapeHtml(pathFor(code))}"${code === lang ? ' selected' : ''}>${code.toUpperCase()}</option>`).join('');
  return `<div class="header-right"><span class="masthead-label">${masthead[lang]}</span><label class="language"><span class="sr-only">${languageName[lang]}</span><select aria-label="${languageName[lang]}" onchange="location.href=this.value">${options}</select></label></div>`;
}

const privacyScript = '<script defer src="/privacy.js" data-analytics="vercel"></script>';

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export function storyUrl(lang, slug) {
  return `${SITE_URL}/${lang}/${route[lang]}/${encodeURIComponent(slug)}/`;
}

const placeRoute = { pt: 'locais', en: 'places', es: 'lugares' };

export function placeUrl(lang, slug) {
  return `${SITE_URL}/${lang}/${placeRoute[lang]}/${encodeURIComponent(slug)}/`;
}

export function groupPlaces(stories) {
  const groups = new Map();
  for (const story of stories) {
    const place = story.place;
    const key = [place.city, place.region, place.country].map(value => value.trim().toLocaleLowerCase('pt-BR')).join('|');
    if (!groups.has(key)) groups.set(key, { place, stories: [] });
    groups.get(key).stories.push(story);
  }
  const used = new Set();
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'pt-BR')).map(([key, group]) => {
    const base = key.replace(/\|/g, '-').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      || `lugar-${createHash('sha256').update(key).digest('hex').slice(0, 10)}`;
    let slug = base;
    for (let number = 2; used.has(slug); number++) slug = `${base}-${number}`;
    used.add(slug);
    return { ...group, slug };
  });
}

// Uma página de lugar com um só dossiê apenas repete o resumo dele: fica no ar para links antigos, mas com
// noindex, fora do sitemap e sem links internos, para não somar páginas de pouco conteúdo.
export const PLACE_MIN_STORIES = 2;

export function placeIsIndexable(group) {
  return group.stories.length >= PLACE_MIN_STORIES;
}

export function localitySlugFor(story, stories = [story]) {
  return groupPlaces(stories).find(group => group.stories.some(item => item.slug === story.slug))?.slug || groupPlaces([story])[0].slug;
}

export function languageLinks(slug) {
  return ['pt', 'en', 'es'].map(lang => `<link rel="alternate" hreflang="${locale[lang]}" href="${storyUrl(lang, slug)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${storyUrl('pt', slug)}">`;
}

export function storyPage(story, lang, localitySlug = localitySlugFor(story), stories = []) {
  const source = story.translations[lang];
  const copy = { ...source, title: plainText(source.title), summary: plainText(source.summary) };
  const words = labels[lang];
  const canonical = storyUrl(lang, story.slug);
  const title = `${copy.title} — Nocturna`;
  const titleEscaped = escapeHtml(title);
  const description = escapeHtml(copy.summary);
  const nav = languageMenu(lang, code => `/${code}/${route[code]}/${encodeURIComponent(story.slug)}/`);
  const paragraphs = renderMarkdown(copy.body);
  const topic = topicForStory(story.slug);
  const group = groupPlaces(stories).find(item => item.slug === localitySlug);
  const placeText = escapeHtml(placeLabel(story.place, lang));
  const placeLine = group && placeIsIndexable(group) ? `<a href="${placeUrl(lang, localitySlug)}">${placeText} · ${words.place}</a>` : placeText;
  const map = mapLink(story.place);
  const location = `<p class="story-map-link"><a href="${escapeHtml(map.href)}" target="_blank" rel="noopener noreferrer">${mapLabels[lang][map.kind]}</a>${map.kind === 'region' ? ` <span class="location-note">· ${mapLabels[lang].approximate}</span>` : ''}</p>`;
  const sources = story.sources.length ? `<section aria-labelledby="sources-heading"><h2 id="sources-heading">${words.sources}</h2><ul>${story.sources.map(item => `<li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a></li>`).join('')}</ul></section>` : '';
  const explore = story.explore?.length ? `<section class="story-explore" aria-labelledby="explore-heading"><h2 id="explore-heading">${words.explore}</h2><p>${words.exploreNote}</p><ul>${story.explore.map(item => `<li><span class="resource-kind">${resourceType[item.kind][lang]}</span><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.labels[lang])}</a></li>`).join('')}</ul></section>` : '';
  const structured = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline: copy.title,
    description: copy.summary, inLanguage: locale[lang],
    datePublished: story.publishedAt, dateModified: story.updatedAt,
    mainEntityOfPage: canonical,
    author: { '@type': 'Person', name: EDITOR, url: `${SITE_URL}${sitePages.about[lang]}` },
    publisher: { '@type': 'Organization', name: 'Nocturna', url: SITE_URL },
  }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="${locale[lang]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#080d14">
<title>${titleEscaped}</title><meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">${languageLinks(story.slug)}
<meta property="og:type" content="article"><meta property="og:site_name" content="Nocturna">
<meta property="og:title" content="${titleEscaped}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}"><meta property="og:locale" content="${locale[lang]}">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${titleEscaped}"><meta name="twitter:description" content="${description}">
<script type="application/ld+json">${structured}</script>
<link rel="stylesheet" href="/styles.css"><script type="module" src="/comments.js"></script>${privacyScript}
</head><body><div class="shell">
<header class="masthead"><a class="brand" href="/${lang}/"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a>${mainNav(lang)}${nav}</header>
<main class="legal"><a class="back" href="/${lang}/">← ${words.back}</a>
<p class="eyebrow">${words.classification}: ${words[story.classification]}</p>
${contentWarning(source, lang)}<h1>${escapeHtml(copy.title)}</h1><p>${escapeHtml(copy.summary)}</p>
<p>${placeLine}${topic ? ` · <a href="${topicPath(lang, topic)}">${topics[topic][lang][1]}</a>` : ''}</p>
${paragraphs}${location}${sources}${explore}${storyColophon(story, lang)}${relatedSection(story, stories, lang)}
${commentPolicyNote(lang)}<section id="comments" class="comments" data-story="${escapeHtml(story.slug)}" data-lang="${lang}"></section></main>
<footer><a class="footer-brand brand" href="/${lang}/" aria-label="Nocturna"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a><span>${words.footer}</span>${footerLinks(lang)}</footer>
</div></body></html>`;
}

// Histórias próximas de um lugar: todas até NEARBY_KM; se forem menos de NEARBY_MIN, completa com as mais próximas.
export const NEARBY_KM = 300;
const NEARBY_MIN = 3, NEARBY_MAX = 12;

export function distanceKm(a, b) {
  const rad = Math.PI / 180, dLat = (b.latitude - a.latitude) * rad, dLon = (b.longitude - a.longitude) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function nearbyStories(group, stories) {
  const own = new Set(group.stories.map(story => story.slug));
  const ranked = stories.filter(story => !own.has(story.slug)).map(story => ({ story, km: distanceKm(group.place, story.place) })).sort((a, b) => a.km - b.km || a.story.slug.localeCompare(b.story.slug));
  const close = ranked.filter(item => item.km <= NEARBY_KM);
  return (close.length >= NEARBY_MIN ? close : ranked.slice(0, NEARBY_MIN)).slice(0, NEARBY_MAX);
}

export function placePage(group, lang, stories = group.stories) {
  const name = placeLabel(group.place, lang);
  const title = { pt: `Histórias de ${name} — Nocturna`, en: `Stories from ${name} — Nocturna`, es: `Historias de ${name} — Nocturna` }[lang];
  const description = { pt: `Explore as histórias publicadas de ${name} e arredores.`, en: `Explore published stories from ${name} and nearby.`, es: `Explora las historias publicadas de ${name} y alrededores.` }[lang];
  const canonical = placeUrl(lang, group.slug);
  const alternates = ['pt', 'en', 'es'].map(code => `<link rel="alternate" hreflang="${locale[code]}" href="${placeUrl(code, group.slug)}">`).join('');
  const nav = languageMenu(lang, code => `/${code}/${placeRoute[code]}/${encodeURIComponent(group.slug)}/`);
  const words = labels[lang];
  const card = (story, meta) => `<article class="place-story">${meta ? `<p class="eyebrow">${meta}</p>` : ''}<h2><a href="${storyUrl(lang, story.slug)}">${escapeHtml(plainText(story.translations[lang].title))}</a></h2><p>${escapeHtml(plainText(story.translations[lang].summary))}</p></article>`;
  const nearby = nearbyStories(group, stories);
  const number = new Intl.NumberFormat(locale[lang], { maximumFractionDigits: 0 });
  const articles = `<section class="place-group" aria-labelledby="here-heading"><h2 id="here-heading" class="place-group-heading">${words.here}</h2>${group.stories.map(story => card(story)).join('')}</section>`
    + (nearby.length ? `<section class="place-group" aria-labelledby="nearby-heading"><h2 id="nearby-heading" class="place-group-heading">${words.nearby}</h2>${nearby.map(({ story, km }) => card(story, `${number.format(km)} km · ${escapeHtml(placeName(story.place.city, lang))}`)).join('')}</section>` : '');
  const structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, inLanguage: locale[lang], url: canonical, mainEntity: { '@type': 'ItemList', itemListElement: group.stories.map((story, index) => ({ '@type': 'ListItem', position: index + 1, url: storyUrl(lang, story.slug) })) } }).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="${locale[lang]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="${placeIsIndexable(group) ? 'index,follow,max-image-preview:large' : 'noindex,follow'}">
<meta name="theme-color" content="#080d14"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonical}">${alternates}<link rel="alternate" hreflang="x-default" href="${placeUrl('pt', group.slug)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Nocturna"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary">
<script type="application/ld+json">${structured}</script><link rel="stylesheet" href="/styles.css">${privacyScript}</head>
<body><div class="shell"><header class="masthead"><a class="brand" href="/${lang}/"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a>${mainNav(lang)}${nav}</header>
<main class="legal place-page"><a class="back" href="/${lang}/">← ${labels[lang].back}</a><h1>${escapeHtml(title.replace(/ — Nocturna$/, ''))}</h1><p>${escapeHtml(description)}</p>${articles}</main>
<footer><a class="footer-brand brand" href="/${lang}/" aria-label="Nocturna"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a><span>${labels[lang].footer}</span>${footerLinks(lang)}</footer>
</div></body></html>`;
}

// Lista completa dos dossiês publicados (/pt/historias/, /en/stories/, /es/historias/), agrupada por país.
const archiveCopy = {
  pt: { title: 'Todos os dossiês', description: 'Lista completa dos dossiês publicados no Nocturna, organizada por país, com resumo e local de cada caso.', intro: 'Cada dossiê reúne o que as fontes documentam sobre um lugar, separa o que é disputado e indica onde ler mais. Os casos estão organizados por país; dentro de cada país, os mais recentes aparecem primeiro.', count: 'dossiês publicados', places: 'Ver histórias deste lugar', page: 'Página', of: 'de', previous: 'Anterior', next: 'Próxima', pagination: 'Páginas da lista', continued: 'continuação' },
  en: { title: 'All dossiers', description: 'Complete list of dossiers published on Nocturna, organized by country, with a summary and location for each case.', intro: 'Each dossier gathers what the sources document about a place, separates what is disputed and points to further reading. Cases are organized by country; within each country, the most recent appear first.', count: 'published dossiers', places: 'See stories from this place', page: 'Page', of: 'of', previous: 'Previous', next: 'Next', pagination: 'List pages', continued: 'continued' },
  es: { title: 'Todos los dosieres', description: 'Lista completa de los dosieres publicados en Nocturna, organizada por país, con el resumen y el lugar de cada caso.', intro: 'Cada dosier reúne lo que las fuentes documentan sobre un lugar, separa lo que está en disputa e indica dónde leer más. Los casos están organizados por país; dentro de cada país, los más recientes aparecen primero.', count: 'dosieres publicados', places: 'Ver historias de este lugar', page: 'Página', of: 'de', previous: 'Anterior', next: 'Siguiente', pagination: 'Páginas de la lista', continued: 'continuación' },
};

export const ARCHIVE_PAGE_SIZE = 20;

// Página 1 em /pt/historias/; as demais em /pt/historias/?p=2 (cada página é canônica de si mesma).
export function archivePath(lang, page = 1) {
  return page > 1 ? `${sitePages.archive[lang]}?p=${page}` : sitePages.archive[lang];
}

export function archivePageCount(stories) {
  return Math.max(1, Math.ceil(stories.length / ARCHIVE_PAGE_SIZE));
}

// Ordem da lista: país (alfabética) e, dentro do país, mais recentes primeiro.
function archiveOrder(stories, lang) {
  return [...stories].sort((a, b) => placeName(a.place.country, lang).localeCompare(placeName(b.place.country, lang), locale[lang])
    || (b.publishedAt || '').localeCompare(a.publishedAt || '') || a.slug.localeCompare(b.slug));
}

function paginationNav(lang, page, pages) {
  if (pages < 2) return '';
  const copy = archiveCopy[lang];
  const link = (number, text, rel = '') => `<a href="${archivePath(lang, number)}"${rel ? ` rel="${rel}"` : ''}>${text}</a>`;
  const numbers = Array.from({ length: pages }, (_, index) => index + 1).map(number => number === page
    ? `<span aria-current="page">${number}</span>`
    : link(number, number, '')).join('');
  return `<nav class="pagination" aria-label="${copy.pagination}">${page > 1 ? link(page - 1, `← ${copy.previous}`, 'prev') : ''}${numbers}${page < pages ? link(page + 1, `${copy.next} →`, 'next') : ''}</nav>`;
}

// Devolve null quando a página não existe.
export function archivePage(stories, lang, page = 1) {
  const pages = archivePageCount(stories);
  if (!Number.isInteger(page) || page < 1 || page > pages) return null;
  const copy = archiveCopy[lang];
  const canonical = `${SITE_URL}${archivePath(lang, page)}`;
  const heading = page > 1 ? `${copy.title}, ${copy.page.toLowerCase()} ${page} ${copy.of} ${pages}` : copy.title;
  const title = `${heading} — Nocturna`;
  const alternates = ['pt', 'en', 'es'].map(code => `<link rel="alternate" hreflang="${locale[code]}" href="${SITE_URL}${archivePath(code, page)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${archivePath('pt', page)}">`;
  const nav = languageMenu(lang, code => archivePath(code, page));
  const localities = new Map(groupPlaces(stories).filter(placeIsIndexable).flatMap(group => group.stories.map(story => [story.slug, group.slug])));
  const ordered = archiveOrder(stories, lang);
  const totals = new Map();
  for (const story of ordered) totals.set(story.place.country.trim(), (totals.get(story.place.country.trim()) || 0) + 1);
  const first = (page - 1) * ARCHIVE_PAGE_SIZE;
  const countries = new Map();
  for (const story of ordered.slice(first, first + ARCHIVE_PAGE_SIZE)) {
    const country = story.place.country.trim();
    if (!countries.has(country)) countries.set(country, []);
    countries.get(country).push(story);
  }
  const sections = [...countries].map(([country, items]) => {
    const continued = ordered.slice(0, first).some(story => story.place.country.trim() === country) ? ` <span>(${copy.continued})</span>` : '';
    return `<section class="archive-country" aria-label="${escapeHtml(placeName(country, lang))}"><h2>${escapeHtml(placeName(country, lang))} <span>(${totals.get(country)})</span>${continued}</h2>${items.map(story => localities.has(story.slug) ? storyCard(story, lang, 'h3').replace('</article>', `<p class="story-card-place"><a href="${placeUrl(lang, localities.get(story.slug))}">${escapeHtml(placeName(story.place.city, lang))} · ${copy.places}</a></p></article>`) : storyCard(story, lang, 'h3')).join('')}</section>`;
  }).join('');
  const pageItems = ordered.slice(first, first + ARCHIVE_PAGE_SIZE);
  const structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: heading, description: copy.description, inLanguage: locale[lang], url: canonical, mainEntity: { '@type': 'ItemList', numberOfItems: stories.length, itemListElement: pageItems.map((story, index) => ({ '@type': 'ListItem', position: first + index + 1, url: storyUrl(lang, story.slug) })) } }).replace(/</g, '\\u003c');
  const status = pages > 1 ? ` · ${copy.page} ${page} ${copy.of} ${pages}` : '';
  const intro = page === 1 ? `<p>${copy.intro}</p><h2>${topicsHeading[lang]}</h2>${topicLinks(lang)}` : '';
  return `<!doctype html><html lang="${locale[lang]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#080d14"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(copy.description)}">
<link rel="canonical" href="${canonical}">${alternates}
<meta property="og:type" content="website"><meta property="og:site_name" content="Nocturna"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(copy.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary">
<script type="application/ld+json">${structured}</script><link rel="stylesheet" href="/styles.css">${privacyScript}</head>
<body><div class="shell"><header class="masthead"><a class="brand" href="/${lang}/"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a>${mainNav(lang)}${nav}</header>
<main class="legal archive-page"><a class="back" href="/${lang}/">← ${labels[lang].back}</a><h1>${escapeHtml(heading)}</h1>${intro}<p class="eyebrow">${stories.length} ${copy.count}${status}</p>${sections}${paginationNav(lang, page, pages)}</main>
<footer><a class="footer-brand brand" href="/${lang}/" aria-label="Nocturna"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a><span>${labels[lang].footer}</span>${footerLinks(lang)}</footer>
</div></body></html>`;
}

const topicCopy = {
  pt: { heading: 'Dossiês deste tema', others: 'Outros temas', archive: 'Ver todos os dossiês', by: 'Responsável editorial' },
  en: { heading: 'Dossiers in this topic', others: 'Other topics', archive: 'See all dossiers', by: 'Editor' },
  es: { heading: 'Dosieres de este tema', others: 'Otros temas', archive: 'Ver todos los dosieres', by: 'Responsable editorial' },
};

export function topicStories(stories, id) {
  const bySlug = new Map(stories.map(story => [story.slug, story]));
  return topicContent[id].slugs.map(slug => bySlug.get(slug)).filter(Boolean);
}

export function topicIdFor(lang, slug) {
  return Object.keys(topics).find(id => topics[id][lang][0] === slug) || null;
}

// Página de tema: texto editorial próprio, com links para os dossiês citados, seguido da lista do tema.
export function topicPage(stories, lang, id) {
  const listed = topicStories(stories, id);
  if (!listed.length) return null;
  const copy = topicContent[id][lang], words = topicCopy[lang], name = topics[id][lang][1];
  const published = new Set(stories.map(story => story.slug));
  const canonical = `${SITE_URL}${topicPath(lang, id)}`;
  const alternates = ['pt', 'en', 'es'].map(code => `<link rel="alternate" hreflang="${locale[code]}" href="${SITE_URL}${topicPath(code, id)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${topicPath('pt', id)}">`;
  const nav = languageMenu(lang, code => topicPath(code, id));
  const text = copy.body.map(paragraph => `<p>${escapeHtml(paragraph).replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, (match, slug, label) => published.has(slug) ? `<a href="${storyPath(lang, slug)}">${label}</a>` : label)}</p>`).join('');
  const title = `${name} — Nocturna`;
  const structured = JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name, description: copy.description, inLanguage: locale[lang], url: canonical, editor: { '@type': 'Person', name: EDITOR, url: `${SITE_URL}${sitePages.about[lang]}` }, mainEntity: { '@type': 'ItemList', numberOfItems: listed.length, itemListElement: listed.map((story, index) => ({ '@type': 'ListItem', position: index + 1, url: storyUrl(lang, story.slug) })) } }).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="${locale[lang]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#080d14"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(copy.description)}">
<link rel="canonical" href="${canonical}">${alternates}
<meta property="og:type" content="website"><meta property="og:site_name" content="Nocturna"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(copy.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary">
<script type="application/ld+json">${structured}</script><link rel="stylesheet" href="/styles.css">${privacyScript}</head>
<body><div class="shell"><header class="masthead"><a class="brand" href="/${lang}/"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a>${mainNav(lang)}${nav}</header>
<main class="legal archive-page topic-page"><a class="back" href="/${lang}/">← ${labels[lang].back}</a><h1>${escapeHtml(name)}</h1>${text}<p class="page-note">${words.by}: <a href="${sitePages.about[lang]}">${EDITOR}</a></p>
<section aria-labelledby="topic-list"><h2 id="topic-list">${words.heading} (${listed.length})</h2>${listed.map(story => storyCard(story, lang, 'h3')).join('')}</section>
<section aria-labelledby="topic-others"><h2 id="topic-others">${words.others}</h2>${topicLinks(lang, id)}<p><a href="${sitePages.archive[lang]}">${words.archive}</a></p></section></main>
<footer><a class="footer-brand brand" href="/${lang}/" aria-label="Nocturna"><span class="brand-mark" aria-hidden="true">✦</span><span>NOCTURNA</span></a><span>${labels[lang].footer}</span>${footerLinks(lang)}</footer>
</div></body></html>`;
}

export function sitemap(stories) {
  const langs = ['pt', 'en', 'es'];
  const entry = (url, alternatives, modified) => {
    const links = langs.map(lang => `<xhtml:link rel="alternate" hreflang="${locale[lang]}" href="${escapeHtml(alternatives[lang])}"/>`).join('');
    return `<url><loc>${escapeHtml(url)}</loc>${modified ? `<lastmod>${escapeHtml(modified)}</lastmod>` : ''}${links}</url>`;
  };
  const home = Object.fromEntries(langs.map(lang => [lang, `${SITE_URL}/${lang}/`]));
  const urls = langs.map(lang => entry(home[lang], home));
  const privacy = Object.fromEntries(langs.map(lang => [lang, `${SITE_URL}/${lang}/privacidade.html`]));
  for (const lang of langs) urls.push(entry(privacy[lang], privacy));
  for (let number = 2; number <= archivePageCount(stories); number++) {
    const alternatives = Object.fromEntries(langs.map(lang => [lang, `${SITE_URL}${archivePath(lang, number)}`]));
    for (const lang of langs) urls.push(entry(alternatives[lang], alternatives));
  }
  for (const page of ['archive', 'method', 'about', 'faq', 'contact', 'comments']) {
    const alternatives = Object.fromEntries(langs.map(lang => [lang, `${SITE_URL}${sitePages[page][lang]}`]));
    for (const lang of langs) urls.push(entry(alternatives[lang], alternatives));
  }
  for (const story of stories) {
    const alternatives = Object.fromEntries(langs.map(lang => [lang, storyUrl(lang, story.slug)]));
    for (const lang of langs) urls.push(entry(alternatives[lang], alternatives, story.updatedAt));
  }
  for (const id of Object.keys(topics)) {
    const listed = topicStories(stories, id);
    if (!listed.length) continue;
    const alternatives = Object.fromEntries(langs.map(lang => [lang, `${SITE_URL}${topicPath(lang, id)}`]));
    for (const lang of langs) urls.push(entry(alternatives[lang], alternatives));
  }
  for (const place of groupPlaces(stories).filter(placeIsIndexable)) {
    const alternatives = Object.fromEntries(langs.map(lang => [lang, placeUrl(lang, place.slug)]));
    const modified = place.stories.map(story => story.updatedAt).sort().at(-1);
    for (const lang of langs) urls.push(entry(alternatives[lang], alternatives, modified));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
}
