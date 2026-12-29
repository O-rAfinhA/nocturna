import assert from 'node:assert/strict';
import test from 'node:test';
import { applyTextFixes, isRetired } from '../api/_lib/text-fixes.mjs';

const copy = extra => Object.fromEntries(['pt', 'en', 'es'].map(lang => [lang, { title: 'T', summary: 'R', body: 'B', ...extra }]));

test('pending editorial fixes apply on public reads without touching the original', () => {
  const story = { slug: 'dalia-negra-elizabeth-short-1947', translations: copy() };
  const fixed = applyTextFixes(story);
  assert.match(fixed.translations.pt.warning, /^Este dossiê trata/);
  assert.equal(story.translations.pt.warning, undefined);
  assert.deepEqual(Object.keys(applyTextFixes(story, ['title', 'summary']).translations.pt), ['title', 'summary', 'body']);
});

test('text already edited in the admin panel wins', () => {
  const story = { slug: 'dalia-negra-elizabeth-short-1947', translations: copy({ warning: 'Meu aviso.' }) };
  assert.equal(applyTextFixes(story).translations.pt.warning, 'Meu aviso.');
  const other = { slug: 'sem-correcoes', translations: copy() };
  assert.equal(applyTextFixes(other), other);
});

test('the duplicated Christa Pike dossier is retired; the current one is not', () => {
  assert.ok(isRetired('christa-pike-colleen-slemmer-knoxville-1995'));
  assert.ok(!isRetired('christa-pike-colleen-slemmer-revisao-outubro-2026'));
});
