import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
// Os .ts importam './matching' sem extensão (padrão do Next); no node --test resolvemos para o .ts.
registerHooks({ resolve: (s, c, next) => { try { return next(s, c); } catch (e) { if (s.startsWith('.')) return next(`${s}.ts`, c); throw e; } } });
const { analyzeAts, sectionOf } = await import('./ats.ts');

const filler = Array.from({ length: 40 }, (_, i) => `- Desenvolvi a funcionalidade ${i} em React e Python, reduzindo o tempo de resposta em ${i + 5}%.`).join('\n');
const full = `Ana Souza
Desenvolvedora Full Stack
ana@exemplo.com · (11) 98888-7777 · São Paulo

RESUMO
Desenvolvedora com foco em aplicações web em React e Python.

EXPERIÊNCIA PROFISSIONAL
Empresa X — 2020 a 2024
${filler}

FORMAÇÃO ACADÊMICA
Bacharelado em Ciência da Computação

COMPETÊNCIAS
React, Python, Docker`;
const job = 'Vaga dev: React, Python, Docker e Kubernetes';

test('sectionOf: títulos com acento, caixa e dois-pontos', () => {
  assert.equal(sectionOf('## Experiência Profissional:'), 'experiencia');
  assert.equal(sectionOf('FORMAÇÃO'), 'formacao');
  assert.equal(sectionOf('Desenvolvi a API de pagamentos'), null);
});

test('currículo completo pontua alto e lista termo ausente da vaga', () => {
  const r = analyzeAts(full, job);
  assert.ok(r.score >= 90, `score ${r.score}`);
  assert.deepEqual(r.missingTerms, ['kubernetes']);
  assert.deepEqual(r.presentTerms.sort(), ['docker', 'python', 'react']);
  for (const id of ['email', 'phone', 'section-resumo', 'section-experiencia', 'section-formacao', 'section-competencias', 'length', 'action-verbs', 'results', 'parseable'])
    assert.ok(r.checks.find(c => c.id === id)?.ok, id);
});

test('sem contato perde pontos', () => {
  const r = analyzeAts(full.replace('ana@exemplo.com · (11) 98888-7777 · ', ''), job);
  const base = analyzeAts(full, job);
  assert.equal(base.score - r.score, 20);
  assert.equal(r.checks.find(c => c.id === 'email').ok, false);
  assert.equal(r.checks.find(c => c.id === 'phone').ok, false);
});

test('sem vaga: cobertura não zera e missingTerms fica vazio', () => {
  const r = analyzeAts(full);
  assert.deepEqual(r.missingTerms, []);
  assert.ok(r.checks.find(c => c.id === 'terms').ok);
});

test('texto curto em tabela: falha tamanho, parseável e seções', () => {
  const r = analyzeAts('Nome | Cargo | Ano\nAna | Dev | 2020\nBia | QA | 2021', job);
  assert.ok(r.score < 30, `score ${r.score}`);
  for (const id of ['parseable', 'length', 'section-experiencia', 'action-verbs']) assert.equal(r.checks.find(c => c.id === id).ok, false, id);
  assert.deepEqual([...r.missingTerms].sort(), ['docker', 'kubernetes', 'python', 'react']);
});
