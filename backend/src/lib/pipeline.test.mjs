import { test } from 'node:test';
import assert from 'node:assert/strict';
import { selectForPlan, dailyTarget, dayKey, queueNote } from './pipeline.ts';

const c = (jobId, score, extra = {}) => ({ jobId, score, ignored: false, duplicateOfId: null, hasApplication: false, ...extra });

test('ordena por score desc e respeita a meta', () => {
  const r = selectForPlan([c('a', 10), c('b', 90), c('c', 50), c('d', 70)], { target: 2, appliedToday: 0, minScore: 1 });
  assert.deepEqual(r.map(x => x.jobId), ['b', 'd']);
});

test('exclui ignoradas, duplicatas, já tratadas e abaixo do score mínimo', () => {
  const r = selectForPlan([
    c('ok', 40), c('ign', 99, { ignored: true }), c('dup', 98, { duplicateOfId: 'ok' }),
    c('app', 97, { hasApplication: true }), c('low', 0),
  ], { target: 30, appliedToday: 0, minScore: 1 });
  assert.deepEqual(r.map(x => x.jobId), ['ok']);
});

test('RB-PD-2: não ultrapassa target - aplicadas hoje - já na fila', () => {
  const all = Array.from({ length: 10 }, (_, i) => c(`j${i}`, 50 + i));
  assert.equal(selectForPlan(all, { target: 5, appliedToday: 2, minScore: 1 }).length, 3);
  assert.equal(selectForPlan(all, { target: 5, appliedToday: 2, queuedToday: 2, minScore: 1 }).length, 1);
  assert.equal(selectForPlan(all, { target: 5, appliedToday: 7, minScore: 1 }).length, 0);
});

test('empate: mais recente primeiro, depois jobId', () => {
  const r = selectForPlan([c('z', 50), c('old', 50, { date: new Date('2026-01-01') }), c('new', 50, { date: new Date('2026-11-01') }), c('a', 50)], { target: 9, appliedToday: 0, minScore: 1 });
  assert.deepEqual(r.map(x => x.jobId), ['new', 'old', 'a', 'z']);
});

test('não altera a lista de entrada', () => {
  const input = [c('a', 1), c('b', 2)];
  selectForPlan(input, { target: 9, appliedToday: 0, minScore: 1 });
  assert.deepEqual(input.map(x => x.jobId), ['a', 'b']);
});

test('dailyTarget: padrão 30 para ausente/inválido', () => {
  assert.equal(dailyTarget(undefined), 30);
  assert.equal(dailyTarget('abc'), 30);
  assert.equal(dailyTarget('0'), 30);
  assert.equal(dailyTarget('12'), 12);
});

test('dayKey/queueNote: YYYY-MM-DD com zero à esquerda', () => {
  const d = new Date(2026, 0, 5, 23, 59);
  assert.equal(dayKey(d), '2026-01-05');
  assert.equal(queueNote(d), 'fila 2026-01-05');
});
