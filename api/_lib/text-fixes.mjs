import { readFileSync } from 'node:fs';

// Correções editoriais de dist/admin/text-fixes.json aplicadas na leitura pública, sem gravar no banco.
// O painel (Revisão de texto pendente) continua sendo o lugar de gravá-las de vez: depois disso, nada muda aqui,
// porque o trecho antigo não existe mais e os campos vazios já estão preenchidos. Mesmas regras de fixApplies e
// applyFix em dist/admin/admin.js.
const { fixes } = JSON.parse(readFileSync(new URL('../../dist/admin/text-fixes.json', import.meta.url), 'utf8'));
const bySlug = fixes.reduce((map, fix) => map.set(fix.slug, [...(map.get(fix.slug) || []), fix]), new Map());

// Versões duplicadas retiradas do ar: o endereço antigo já redireciona em vercel.json.
export function isRetired(slug) {
  return (bySlug.get(slug) || []).some(fix => fix.field === 'status' && fix.set !== 'published');
}

export function applyTextFixes(story, fields = ['title', 'summary', 'body', 'warning']) {
  const pending = (bySlug.get(story.slug) || []).filter(fix => fields.includes(fix.field));
  if (!pending.length) return story;
  const translations = structuredClone(story.translations);
  for (const fix of pending) {
    const copy = translations[fix.lang];
    if (!copy) continue;
    const text = copy[fix.field];
    if (typeof fix.set === 'string') {
      if (!(typeof text === 'string' && text.trim())) copy[fix.field] = fix.set;
    } else if (typeof text === 'string') {
      if (fix.all) copy[fix.field] = text.split(fix.from).join(fix.to);
      else if (text.split(fix.from).length === 2) copy[fix.field] = text.replace(fix.from, () => fix.to);
    }
  }
  return { ...story, translations };
}
