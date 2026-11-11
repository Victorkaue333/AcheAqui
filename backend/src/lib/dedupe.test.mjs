import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fingerprint, duplicateTarget } from './dedupe.ts';

test('fingerprint ignora acentos, caixa, pontuação e espaços extras', () => {
  assert.equal(fingerprint('Desenvolvedor(a)  Back-end SÊNIOR', 'Ação Ltda.'), fingerprint('desenvolvedor a back end senior', 'acao ltda'));
  assert.equal(fingerprint('Dev', 'Acme'), 'dev|acme');
});

test('fingerprint distingue empresas diferentes com o mesmo título', () => {
  assert.notEqual(fingerprint('Dev Python', 'Acme'), fingerprint('Dev Python', 'Globex'));
});


test('dedupe entre fontes: nova vaga aponta para a raiz da mais antiga; a mais antiga não é marcada', () => {
  const old = new Date('2026-01-01'), now = new Date('2026-02-01');
  assert.equal(duplicateTarget({ id: 'a', duplicateOfId: null, createdAt: old }, null), 'a');
  assert.equal(duplicateTarget({ id: 'b', duplicateOfId: 'a', createdAt: old }, null), 'a');
  assert.equal(duplicateTarget({ id: 'a', duplicateOfId: null, createdAt: now }, old), null);
  assert.equal(duplicateTarget({ id: 'a', duplicateOfId: null, createdAt: old }, now), 'a');
  assert.equal(duplicateTarget(null, null), null);
});
