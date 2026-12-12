import assert from 'node:assert/strict';
import test from 'node:test';
import { ARCHIVE_PAGE_SIZE, archivePage, archivePath, groupPlaces, localitySlugFor, nearbyStories, placePage, placeUrl, sitemap, storyPage, storyUrl } from '../api/_lib/seo.mjs';
import { recentStoriesHtml, sitePages } from '../dist/site-links.js';

const story = {
  slug: 'historia-exemplo', status: 'published', classification: 'documented',
  publishedAt: '2026-01-01', updatedAt: '2026-02-01',
  place: { city: 'Cidade', region: 'Região', country: 'Brasil' },
  translations: Object.fromEntries(['pt', 'en', 'es'].map(lang => [lang, {
    title: `Título ${lang} <teste>`, summary: `Resumo ${lang} & contexto`,
    body: 'Primeiro parágrafo.\n\nSegundo parágrafo com <script>.',
  }])),
  sources: [{ title: 'Arquivo', url: 'https://example.org/documento' }],
  explore: [{ kind: 'video', url: 'https://example.org/video', labels: { pt: 'Vídeo', en: 'Video', es: 'Vídeo' } }],
};

for (const lang of ['pt', 'en', 'es']) {
  test(`article HTML includes readable content and ${lang} search metadata`, () => {
    const html = storyPage(story, lang);
    assert.match(html, /<h1>Título [a-z]{2} &lt;teste&gt;<\/h1>/);
    assert.match(html, /<p>Segundo parágrafo com &lt;script&gt;\.<\/p>/);
    assert.ok(html.includes(`<link rel="canonical" href="${storyUrl(lang, story.slug)}">`));
    assert.match(html, /hreflang="pt-BR"/);
    assert.match(html, /hreflang="en"/);
    assert.match(html, /hreflang="es"/);
    assert.match(html, /"@type":"Article"/);
    assert.ok(!html.includes('Segundo parágrafo com <script>.'));
    assert.ok(html.includes('<script defer src="/privacy.js" data-analytics="vercel"></script>'));
    assert.ok(!html.includes('/_vercel/insights/script.js'));
    assert.match(html, new RegExp(`<option value="/${lang}/(historias|stories)/historia-exemplo/" selected>${lang.toUpperCase()}</option>`));
    assert.equal((html.match(/<option /g) || []).length, 3);
    assert.ok(!html.includes('article-languages'));
    assert.ok(!html.includes('story-reader.js'));
    assert.ok(!html.includes('id="story-reader"'));
  });
}

test('sitemap contains only supplied published stories and their translations', () => {
  const xml = sitemap([story]);
  assert.equal((xml.match(/<url>/g) || []).length, 30);
  for (const page of ['archive', 'method', 'about', 'faq', 'contact', 'comments']) for (const lang of ['pt', 'en', 'es']) assert.ok(xml.includes(`https://portalnocturna.com.br${sitePages[page][lang]}`));
  assert.ok(xml.includes('/pt/privacidade.html'));
  assert.ok(xml.includes('/en/privacidade.html'));
  assert.ok(xml.includes('/es/privacidade.html'));
  assert.ok(xml.includes(storyUrl('pt', story.slug)));
  assert.ok(xml.includes(storyUrl('en', story.slug)));
  assert.ok(xml.includes(storyUrl('es', story.slug)));
  assert.ok(xml.includes('<lastmod>2026-02-01</lastmod>'));
});

test('place pages list only stories from that place', () => {
  const group = groupPlaces([story])[0];
  assert.equal(group.slug, 'cidade-regiao-brasil');
  const html = placePage(group, 'pt');
  assert.ok(html.includes(`<link rel="canonical" href="${placeUrl('pt', group.slug)}">`));
  assert.ok(html.includes(storyUrl('pt', story.slug)));
  assert.match(html, /<h1>Histórias de Cidade, Região, Brasil<\/h1>/);
});

test('places without Latin letters still get a stable URL slug', () => {
  const tokyo = { ...story, slug: 'historia-toquio', place: { city: '東京', region: '東京都', country: '日本' } };
  const [group] = groupPlaces([tokyo]);
  assert.match(group.slug, /^lugar-[a-f0-9]{10}$/);
  assert.equal(groupPlaces([tokyo])[0].slug, group.slug);
});

test('story pages link to the de-duplicated slug of their own place', () => {
  const first = { ...story, slug: 'primeira', place: { city: 'São Paulo', region: 'SP', country: 'Brasil' } };
  const second = { ...story, slug: 'segunda', place: { city: 'Sao Paulo', region: 'SP', country: 'Brasil' } };
  const groups = groupPlaces([first, second]);
  assert.deepEqual(groups.map(group => group.slug).sort(), ['sao-paulo-sp-brasil', 'sao-paulo-sp-brasil-2']);
  for (const item of [first, second]) {
    const expected = groups.find(group => group.stories.includes(item)).slug;
    assert.equal(localitySlugFor(item, [first, second]), expected);
    assert.ok(storyPage(item, 'pt', localitySlugFor(item, [first, second])).includes(placeUrl('pt', expected)));
  }
});

test('story pages link to the map between the article and the sources', () => {
  const located = { ...story, place: { ...story.place, latitude: -25.4321, longitude: -49.2765 } };
  const html = storyPage(located, 'pt');
  // Local aproximado: alfinete no ponto arredondado (~1 km).
  const link = html.indexOf('https://www.google.com/maps/search/?api=1&amp;query=-25.43%2C-49.28');
  assert.ok(link > html.indexOf('Segundo parágrafo') && link < html.indexOf('id="sources-heading"'));
  assert.match(html, />Ver no Google Maps<\/a> <span class="location-note">· Local aproximado<\/span>/);
  // Street View cadastrado num local aproximado não é publicado.
  assert.ok(!storyPage({ ...located, place: { ...located.place, streetViewUrl: 'https://www.google.com/maps/@-25.4,-49.2,3a' } }, 'pt').includes('3a'));
  const exact = { ...located, place: { ...located.place, precision: 'exact', mapQuery: 'Edifício Martinelli, São Paulo' } };
  assert.match(storyPage(exact, 'es'), /<a href="https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Edif%C3%ADcio%20Martinelli%2C%20S%C3%A3o%20Paulo" target="_blank" rel="noopener noreferrer">Ver en Google Maps<\/a><\/p>/);
  const street = storyPage({ ...exact, place: { ...exact.place, streetViewUrl: 'https://www.google.com/maps/@-25.4,-49.2,3a,75y,90h' } }, 'en');
  assert.match(street, /<a href="https:\/\/www\.google\.com\/maps\/@-25\.4,-49\.2,3a,75y,90h" target="_blank" rel="noopener noreferrer">Open in Street View<\/a><\/p>/);
});

test('place pages also list nearby stories, closest first', () => {
  const at = (slug, city, latitude, longitude) => ({ ...story, slug, place: { city, region: 'R', country: 'Brasil', latitude, longitude } });
  const curitiba = at('curitiba', 'Curitiba', -25.43, -49.27);
  const all = [curitiba, at('guaratuba', 'Guaratuba', -25.88, -48.58), at('sao-paulo', 'São Paulo', -23.55, -46.63), at('colares', 'Colares', -0.94, -48.28), at('varginha', 'Varginha', -21.55, -45.43)];
  const group = groupPlaces(all).find(item => item.stories.includes(curitiba));
  // Só Guaratuba fica a menos de 300 km; completa com as mais próximas até 3.
  assert.deepEqual(nearbyStories(group, all).map(item => item.story.slug), ['guaratuba', 'sao-paulo', 'varginha']);
  const html = placePage(group, 'pt', all);
  assert.ok(html.indexOf('>Neste lugar<') < html.indexOf('>Histórias próximas<'));
  assert.match(html, /<p class="eyebrow">\d+ km · Guaratuba<\/p>/);
  assert.ok(!html.includes('/colares/'));
  const near = [curitiba, ...Array.from({ length: 5 }, (_, i) => at(`perto-${i}`, 'Perto', -25.43 + i * 0.1, -49.27))];
  assert.equal(nearbyStories(groupPlaces(near).find(item => item.stories.includes(curitiba)), [...near, ...all.slice(1)]).length, 6);
});

test('archive page lists every published story, grouped by country, with links to story and place pages', () => {
  const other = { ...story, slug: 'outra-historia', publishedAt: '2026-03-01', place: { city: 'Lisboa', region: 'Lisboa', country: 'Portugal' } };
  for (const lang of ['pt', 'en', 'es']) {
    const html = archivePage([story, other], lang);
    assert.ok(html.includes(`<link rel="canonical" href="https://portalnocturna.com.br${sitePages.archive[lang]}">`));
    assert.ok(html.includes(storyUrl(lang, story.slug).replace('https://portalnocturna.com.br', '')));
    assert.ok(html.includes(placeUrl(lang, 'lisboa-lisboa-portugal')));
    assert.ok(html.indexOf('>Brasil') < html.indexOf('>Portugal'));
    assert.match(html, /"@type":"CollectionPage"/);
    assert.ok(!html.includes('<teste>'));
  }
});

test('story, place and archive pages link to the institutional pages in the footer', () => {
  const group = groupPlaces([story])[0];
  for (const lang of ['pt', 'en', 'es']) {
    for (const html of [storyPage(story, lang), placePage(group, lang), archivePage([story], lang)]) {
      for (const page of ['archive', 'about', 'contact', 'privacy']) assert.ok(html.includes(`href="${sitePages[page][lang]}"`), `${lang} ${page}`);
    }
  }
});

test('recent stories on the home page keep the given order and limit, with escaped text', () => {
  const many = Array.from({ length: 15 }, (_, index) => ({ ...story, slug: `historia-${index}` }));
  const html = recentStoriesHtml(many, 'en');
  assert.equal((html.match(/<article /g) || []).length, 12);
  assert.ok(html.indexOf('/en/stories/historia-0/') < html.indexOf('/en/stories/historia-1/'));
  assert.ok(html.includes('Título en &lt;teste&gt;'));
  assert.ok(html.includes('Documented · Cidade, Brazil'));
});

test('archive is paginated with self-canonical pages, prev/next links and 404 beyond the last page', () => {
  const many = Array.from({ length: ARCHIVE_PAGE_SIZE * 2 + 5 }, (_, index) => ({ ...story, slug: `caso-${String(index).padStart(2, '0')}`, publishedAt: `2026-01-${String((index % 28) + 1).padStart(2, '0')}` }));
  const cards = html => (html.match(/<article class="story-card">/g) || []).length;
  const first = archivePage(many, 'pt');
  assert.equal(cards(first), ARCHIVE_PAGE_SIZE);
  assert.ok(first.includes('<link rel="canonical" href="https://portalnocturna.com.br/pt/historias/">'));
  assert.ok(first.includes('href="/pt/historias/?p=2" rel="next"'));
  assert.ok(!first.includes('rel="prev"'));
  const second = archivePage(many, 'en', 2);
  assert.ok(second.includes('<link rel="canonical" href="https://portalnocturna.com.br/en/stories/?p=2">'));
  assert.ok(second.includes('hreflang="es" href="https://portalnocturna.com.br/es/historias/?p=2"'));
  assert.ok(second.includes('href="/en/stories/" rel="prev"'));
  assert.ok(second.includes('<span aria-current="page">2</span>'));
  assert.ok(second.includes('(continued)'));
  assert.match(second, /<title>All dossiers, page 2 of 3/);
  const last = archivePage(many, 'es', 3);
  assert.equal(cards(last), 5);
  assert.ok(!last.includes('rel="next"'));
  assert.equal(archivePage(many, 'pt', 4), null);
  assert.equal(archivePage(many, 'pt', 0), null);
  const all = new Set([1, 2, 3].flatMap(page => [...archivePage(many, 'pt', page).matchAll(/href="\/pt\/historias\/(caso-\d+)\/"/g)].map(match => match[1])));
  assert.equal(all.size, many.length);
  assert.equal(archivePath('pt', 1), '/pt/historias/');
  const xml = sitemap(many);
  assert.ok(xml.includes('https://portalnocturna.com.br/en/stories/?p=3'));
  assert.ok(!xml.includes('?p=4'));
});

test('story pages show the content warning, dates, editor, method link, related dossiers and comment policy', () => {
  const at = (slug, latitude) => ({ ...story, slug, place: { ...story.place, city: `Cidade ${slug}`, latitude, longitude: 0 } });
  const main = { ...at('principal', 0), translations: { ...story.translations, pt: { ...story.translations.pt, warning: 'Descreve um homicídio <real>.' } } };
  const catalog = [main, at('perto', 1), at('medio', 2), at('longe', 3), at('muito-longe', 40)];
  const html = storyPage(main, 'pt', undefined, catalog);
  assert.match(html, /<p class="content-warning" role="note"><strong>Aviso de conteúdo:<\/strong> Descreve um homicídio &lt;real&gt;\.<\/p><h1>/);
  assert.match(html, /Publicado em 1 de janeiro de 2026 · Atualizado em 1 de fevereiro de 2026 · Responsável editorial: Rafael Correia · <a href="\/pt\/como-os-dossies-sao-feitos.html">/);
  const related = html.slice(html.indexOf('story-related'));
  assert.ok(related.indexOf('/pt/historias/perto/') < related.indexOf('/pt/historias/medio/'));
  assert.ok(related.includes('/pt/historias/longe/'));
  assert.ok(!related.includes('/pt/historias/muito-longe/'));
  assert.ok(!related.includes('/pt/historias/principal/'));
  assert.ok(html.includes('<a href="/pt/politica-de-comentarios.html">política de comentários</a>'));
  assert.ok(!storyPage(main, 'en', undefined, catalog).includes('content-warning'), 'warnings are per language');
  assert.match(storyPage(story, 'en'), /Published January 1, 2026 · Updated February 1, 2026 · Editor: Rafael Correia/);
  assert.ok(!storyPage(story, 'pt').includes('story-related'));
});

test('place names are shown in the reader language', async () => {
  const { placeLabel, placeName } = await import('../dist/place-names.js');
  const place = { city: 'Filadélfia', region: 'Pensilvânia', country: 'Estados Unidos', latitude: 39.95, longitude: -75.16 };
  assert.equal(placeLabel(place, 'pt'), 'Filadélfia, Pensilvânia, Estados Unidos');
  assert.equal(placeLabel(place, 'en'), 'Philadelphia, Pennsylvania, United States');
  assert.equal(placeLabel(place, 'es'), 'Filadelfia, Pensilvania, Estados Unidos');
  assert.equal(placeLabel({ city: 'Havana', region: 'Havana', country: 'Cuba' }, 'en'), 'Havana, Cuba');
  assert.equal(placeName('Lugar sem tradução', 'en'), 'Lugar sem tradução');
  const german = { ...story, slug: 'alemanha', place: { city: 'Rotenburg an der Fulda', region: 'Hessen', country: 'Alemanha', latitude: 51, longitude: 9.7 } };
  assert.ok(storyPage(german, 'en').includes('Rotenburg an der Fulda, Hesse, Germany'));
  assert.ok(archivePage([german], 'es').includes('<h2>Alemania <span>(1)</span>'));
  assert.ok(archivePage([german], 'en').includes('Germany'));
  assert.ok(!archivePage([german], 'en').includes('Alemanha'));
});
