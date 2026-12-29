// Páginas institucionais, rodapé e cartões de dossiês compartilhados.
// Usado por app.js (navegador), api/_lib/seo.mjs (páginas geradas na Vercel) e scripts/build.mjs (página inicial).
// build_pages.py tem equivalentes (SITE_PAGES e site_footer_links) para as páginas estáticas.

import { plainText } from './markdown.js';
import { placeLabel } from './place-names.js';

export const storyRoute = { pt: 'historias', en: 'stories', es: 'historias' };

export const sitePages = {
  archive: { pt: '/pt/historias/', en: '/en/stories/', es: '/es/historias/' },
  method: { pt: '/pt/como-os-dossies-sao-feitos.html', en: '/en/how-dossiers-are-made.html', es: '/es/como-se-hacen-los-dosieres.html' },
  about: { pt: '/pt/sobre.html', en: '/en/about.html', es: '/es/acerca.html' },
  faq: { pt: '/pt/perguntas-frequentes.html', en: '/en/faq.html', es: '/es/preguntas-frecuentes.html' },
  contact: { pt: '/pt/contato.html', en: '/en/contact.html', es: '/es/contacto.html' },
  comments: { pt: '/pt/politica-de-comentarios.html', en: '/en/comment-policy.html', es: '/es/politica-de-comentarios.html' },
  privacy: { pt: '/pt/privacidade.html', en: '/en/privacidade.html', es: '/es/privacidade.html' },
};

export const siteLabels = {
  pt: { archive: 'Todos os dossiês', method: 'Como os dossiês são feitos', about: 'Sobre', faq: 'Perguntas frequentes', contact: 'Contato', comments: 'Política de comentários', privacy: 'Privacidade', footerNav: 'Páginas do site', documented: 'Documentado', unverified: 'Relato não verificado', fiction: 'Ficção' },
  en: { archive: 'All dossiers', method: 'How the dossiers are made', about: 'About', faq: 'FAQ', contact: 'Contact', comments: 'Comment policy', privacy: 'Privacy', footerNav: 'Site pages', documented: 'Documented', unverified: 'Unverified account', fiction: 'Fiction' },
  es: { archive: 'Todos los dosieres', method: 'Cómo se hacen los dosieres', about: 'Acerca de', faq: 'Preguntas frecuentes', contact: 'Contacto', comments: 'Política de comentarios', privacy: 'Privacidad', footerNav: 'Páginas del sitio', documented: 'Documentado', unverified: 'Relato no verificado', fiction: 'Ficción' },
};

// Páginas por tema. Os textos e a lista de dossiês de cada tema ficam em api/_lib/topics.mjs.
export const topicRoute = { pt: 'temas', en: 'topics', es: 'temas' };
export const topics = {
  disappearances: { pt: ['desaparecimentos', 'Desaparecimentos'], en: ['disappearances', 'Disappearances'], es: ['desapariciones', 'Desapariciones'] },
  unsolved: { pt: ['casos-sem-solucao', 'Casos sem solução'], en: ['unsolved-cases', 'Unsolved cases'], es: ['casos-sin-resolver', 'Casos sin resolver'] },
  justice: { pt: ['crimes-e-justica', 'Crimes e justiça'], en: ['crime-and-justice', 'Crime and justice'], es: ['crimenes-y-justicia', 'Crímenes y justicia'] },
  skies: { pt: ['ovnis-e-fenomenos', 'OVNIs e fenômenos'], en: ['ufos-and-phenomena', 'UFOs and phenomena'], es: ['ovnis-y-fenomenos', 'Ovnis y fenómenos'] },
  legends: { pt: ['lendas-e-criaturas', 'Lendas e criaturas'], en: ['legends-and-creatures', 'Legends and creatures'], es: ['leyendas-y-criaturas', 'Leyendas y criaturas'] },
  beliefs: { pt: ['seitas-e-crencas', 'Seitas e crenças'], en: ['cults-and-beliefs', 'Cults and beliefs'], es: ['sectas-y-creencias', 'Sectas y creencias'] },
  disasters: { pt: ['desastres', 'Desastres'], en: ['disasters', 'Disasters'], es: ['desastres', 'Desastres'] },
  history: { pt: ['historia-e-ciencia', 'História e ciência'], en: ['history-and-science', 'History and science'], es: ['historia-y-ciencia', 'Historia y ciencia'] },
};
export const topicsHeading = { pt: 'Explore por tema', en: 'Explore by topic', es: 'Explora por tema' };

export function topicPath(lang, id) {
  return `/${lang}/${topicRoute[lang]}/${topics[id][lang][0]}/`;
}

export function topicLinks(lang, current = '') {
  return `<ul class="topic-links">${Object.keys(topics).map(id => `<li>${id === current ? `<span aria-current="page">${topics[id][lang][1]}</span>` : `<a href="${topicPath(lang, id)}">${topics[id][lang][1]}</a>`}</li>`).join('')}</ul>`;
}

// Menu principal, igual em todas as páginas (main_nav em build_pages.py).
export const NAV_PAGES = ['archive', 'method', 'about', 'contact'];
export const navLabels = {
  pt: { archive: 'Dossiês', method: 'Método', about: 'Sobre', contact: 'Contato', nav: 'Menu principal' },
  en: { archive: 'Dossiers', method: 'Method', about: 'About', contact: 'Contact', nav: 'Main menu' },
  es: { archive: 'Dosieres', method: 'Método', about: 'Acerca de', contact: 'Contacto', nav: 'Menú principal' },
};

export function navLinks(lang) {
  return NAV_PAGES.map(page => `<a href="${sitePages[page][lang]}">${navLabels[lang][page]}</a>`).join('');
}

export function mainNav(lang) {
  return `<nav class="main-nav" aria-label="${navLabels[lang].nav}">${navLinks(lang)}</nav>`;
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

// Mesma ordem de FOOTER_PAGES em build_pages.py.
export const FOOTER_PAGES = ['archive', 'method', 'about', 'faq', 'contact', 'comments', 'privacy'];

export function footerLinks(lang) {
  const words = siteLabels[lang];
  return `<nav class="footer-links" aria-label="${words.footerNav}">${FOOTER_PAGES.map(page => `<a href="${sitePages[page][lang]}">${words[page]}</a>`).join('')}</nav>`;
}

export function storyPath(lang, slug) {
  return `/${lang}/${storyRoute[lang]}/${encodeURIComponent(slug)}/`;
}

// Cartão de dossiê (página inicial e lista completa): classificação, local, título com link e resumo.
export function storyCard(story, lang, heading = 'h3') {
  const copy = story.translations[lang];
  const place = placeLabel(story.place, lang, ['city', 'country']);
  return `<article class="story-card"><p class="eyebrow">${siteLabels[lang][story.classification]} · ${escapeHtml(place)}</p><${heading}><a href="${storyPath(lang, story.slug)}">${escapeHtml(plainText(copy.title))}</a></${heading}><p>${escapeHtml(plainText(copy.summary))}</p></article>`;
}

export const RECENT_LIMIT = 12;

// Dossiês recentes da página inicial; a lista já vem ordenada (mais recentes primeiro).
export function recentStoriesHtml(stories, lang, limit = RECENT_LIMIT) {
  return stories.slice(0, limit).map(story => storyCard(story, lang)).join('');
}

// Data por extenso (AAAA-MM-DD), igual a format_date em build_pages.py.
const MONTHS = {
  pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
};

export function formatDate(value, lang) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
  if (!match) return '';
  const [, year, month, day] = match;
  const name = MONTHS[lang][Number(month) - 1];
  return lang === 'en' ? `${name} ${Number(day)}, ${year}` : `${Number(day)} de ${name} de ${year}`;
}

// Responsável editorial exibido no fim de cada dossiê (veja a página "Como os dossiês são feitos").
export const EDITOR = 'Rafael Correia';

export const storyLabels = {
  pt: { warning: 'Aviso de conteúdo', classification: 'Classificação', published: 'Publicado em', updated: 'Atualizado em', editor: 'Responsável editorial', related: 'Continue explorando', commentNote: 'Os comentários passam por moderação antes de aparecer. Leia a', commentLink: 'política de comentários' },
  en: { warning: 'Content warning', classification: 'Classification', published: 'Published', updated: 'Updated', editor: 'Editor', related: 'Keep exploring', commentNote: 'Comments are moderated before they appear. Read the', commentLink: 'comment policy' },
  es: { warning: 'Aviso de contenido', classification: 'Clasificación', published: 'Publicado el', updated: 'Actualizado el', editor: 'Responsable editorial', related: 'Sigue explorando', commentNote: 'Los comentarios se moderan antes de publicarse. Lee la', commentLink: 'política de comentarios' },
};

// Aviso de conteúdo opcional (translations[lang].warning), mostrado antes do título.
export function contentWarning(copy, lang) {
  const text = typeof copy?.warning === 'string' ? copy.warning.trim() : '';
  return text ? `<p class="content-warning" role="note"><strong>${storyLabels[lang].warning}:</strong> ${escapeHtml(text)}</p>` : '';
}

// Linha final do dossiê: classificação, datas, responsável e link para o método.
export function storyColophon(story, lang) {
  const words = storyLabels[lang];
  const parts = [`${words.classification}: ${siteLabels[lang][story.classification]}`];
  if (story.publishedAt) parts.push(`${words.published} ${formatDate(story.publishedAt, lang)}`);
  if (story.updatedAt && story.updatedAt !== story.publishedAt) parts.push(`${words.updated} ${formatDate(story.updatedAt, lang)}`);
  parts.push(`${words.editor}: ${EDITOR}`);
  return `<p class="story-colophon">${parts.join(' · ')} · <a href="${sitePages.method[lang]}">${siteLabels[lang].method}</a></p>`;
}

export function commentPolicyNote(lang) {
  const words = storyLabels[lang];
  return `<p class="comment-policy-note">${words.commentNote} <a href="${sitePages.comments[lang]}">${words.commentLink}</a>.</p>`;
}

function distance(a, b) {
  const rad = Math.PI / 180, dLat = (b.latitude - a.latitude) * rad, dLon = (b.longitude - a.longitude) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

// Dossiês relacionados: os mais próximos no mapa, sem repetir o próprio dossiê.
export const RELATED_LIMIT = 3;
export function relatedStories(story, stories, limit = RELATED_LIMIT) {
  return stories
    .filter(item => item.slug !== story.slug && Number.isFinite(item.place?.latitude) && Number.isFinite(item.place?.longitude))
    .map(item => ({ item, gap: distance(story.place, item.place) }))
    .sort((a, b) => a.gap - b.gap || a.item.slug.localeCompare(b.item.slug))
    .slice(0, limit)
    .map(({ item }) => item);
}

export function relatedSection(story, stories, lang) {
  const related = relatedStories(story, stories);
  return related.length ? `<section class="story-related" aria-labelledby="related-heading"><h2 id="related-heading">${storyLabels[lang].related}</h2>${related.map(item => storyCard(item, lang, 'h3')).join('')}</section>` : '';
}
