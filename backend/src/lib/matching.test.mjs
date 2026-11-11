import { test } from 'node:test';
import assert from 'node:assert/strict';
import { match, detectSkills, MIN_SCORE } from './matching.ts';

test('detectSkills: termos conhecidos, palavra inteira, ponto escapado', () => {
  assert.deepEqual(detectSkills('Trabalho com Next.js, C# e .NET; next-js e reactivo não contam'), ['next.js', 'c#', '.net']);
});

test('AC-02: termo citado no currículo mas não confirmado não vira evidência', () => {
  const r = match({ skills: ['react'], headline: '' }, { title: 'Dev', description: 'Requer python e react' });
  assert.deepEqual(r.matched, ['react']);
  assert.deepEqual(r.missing, ['python']);
  assert.equal(r.score, 50);
  assert.ok(r.score >= MIN_SCORE);
});

test('vaga sem termos conhecidos: score 0 e evidência insuficiente', () => {
  const r = match({ skills: ['python'] }, { title: 'Vendedor', description: 'Atendimento ao cliente' });
  assert.equal(r.score, 0);
  assert.equal(r.insufficientEvidence, true);
});

test('sinônimos viram o termo canônico em detectSkills e match', () => {
  assert.deepEqual(detectSkills('Experiência com NodeJS, Postgres e k8s'), ['node.js', 'postgresql', 'kubernetes']);
  const r = match({ skills: ['node'] }, { title: 'Dev', description: 'Requer Node.js' });
  assert.deepEqual(r.matched, ['node.js']);
  assert.equal(r.score, 100);
});
