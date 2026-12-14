import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPremiumRepertoireHtml } from '../lib/repertoire/renderPremiumRepertoireHtmlFixed.js';

test('repertoire uses flowing sections and preserves the full notes and order', () => {
  const html = renderPremiumRepertoireHtml({ clientName:'Exemplo', eventDate:'2026-12-19', cortejo:[
    { section:'cortejo', order:2, label:'Noiva', songName:'Segunda', notes:'Primeira prioridade: Segunda.\nSegunda opção: Alternativa (https://example.org/song).\nNão são duas músicas obrigatórias.' },
    { section:'cortejo', order:1, label:'Padrinhos', songName:'Primeira', referenceLink:'https://example.org/first' }
  ]});
  assert.match(html, /\.section\s*\{[^}]*break-inside:\s*auto/s);
  assert.ok(html.indexOf('Primeira</span>') < html.indexOf('Segunda</span>'));
  assert.match(html, /class="item-number">01/);
  assert.match(html, /class="notes-box"/);
  assert.match(html, /href="https:\/\/example.org\/song"/);
  assert.match(html, /Não são duas músicas obrigatórias/);
  assert.match(html, /19\/12\/2026/);
});
test('notes escape untrusted markup and do not turn unsafe protocols into links', () => {
  const html = renderPremiumRepertoireHtml({cortejo:[{section:'cortejo',songName:'Música',notes:'<script>alert(1)</script>\njavascript:alert(1)'}]});
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(html.includes('&lt;script&gt;'));
});
