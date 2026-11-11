import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => { try { return next(s, c); } catch (e) { if (s.startsWith('.')) return next(`${s}.ts`, c); throw e; } } });
const { suggestSearches, roleFrom, guessSeniority, rankSkills } = await import('./search-suggest.ts');

const profile = {
  headline: '  Desenvolvedor   Full Stack, com foco em produtos SaaS',
  skills: ['React', 'node', 'Python', 'Scrum'],
  location: 'São Paulo',
  resumeText: 'Projeto A com Python e Docker\nAPI em Python\nFront em React\nDocker em produção\nDocker de novo',
};

test('RB-BC-1: headline limpa e cortada no primeiro separador', () => {
  assert.equal(roleFrom(profile.headline), 'Desenvolvedor Full Stack');
  assert.equal(roleFrom('Engenheira de Dados | Python | AWS'), 'Engenheira de Dados');
  assert.equal(roleFrom(null), '');
});

test('happy path: até 3 buscas, papel + 2 skills mais citadas, remoto, local do perfil', () => {
  const r = suggestSearches(profile, []);
  assert.deepEqual(r.map(s => s.query), ['Desenvolvedor Full Stack', 'Desenvolvedor Full Stack python', 'Desenvolvedor Full Stack react']);
  assert.ok(r.every(s => s.name === s.query && s.modality === 'REMOTE' && s.location === 'São Paulo' && s.seniority === null));
  assert.deepEqual(r[0].technologies, ['python', 'react', 'node.js']);
});

test('RB-BC-2: skill frequente no texto mas não confirmada nunca entra (docker)', () => {
  const r = suggestSearches(profile, []);
  assert.ok(r.every(s => !s.query.includes('docker') && !s.technologies.includes('docker')));
  assert.deepEqual(rankSkills(['Scrum', 'Liderança'], 'docker docker'), []);
});

test('RB-BC-3: empate de frequência segue a ordem do perfil; no máximo 5 tecnologias', () => {
  assert.deepEqual(rankSkills(['vue', 'go', 'rust', 'java', 'php', 'ruby', 'react'], ''), ['vue', 'rust', 'java', 'php', 'ruby', 'react']);
  assert.equal(suggestSearches({ headline: 'Dev', skills: ['vue', 'rust', 'java', 'php', 'ruby', 'react'] }, [])[0].technologies.length, 5);
});

test('skill já presente no papel não se repete ("Desenvolvedor React react")', () => {
  const r = suggestSearches({ headline: 'Desenvolvedor React', skills: ['react', 'typescript', 'node'], resumeText: '' }, []);
  assert.deepEqual(r.map(s => s.query), ['Desenvolvedor React', 'Desenvolvedor React typescript', 'Desenvolvedor React node.js']);
});

test('sem headline: buscas só pelas skills; sem headline nem skills: nada; local padrão Brasil', () => {
  assert.deepEqual(suggestSearches({ headline: '', skills: ['python', 'django'] }, []).map(s => [s.query, s.location]), [['python', 'Brasil'], ['django', 'Brasil']]);
  assert.deepEqual(suggestSearches({ headline: ' ', skills: ['Scrum'] }, []), []);
});

test('RB-BC-4: senioridade só por palavra explícita; headline decide; texto ambíguo vira null', () => {
  assert.equal(guessSeniority('Desenvolvedora Sênior', 'Comecei como estagiária, depois júnior'), 'Sênior');
  assert.equal(guessSeniority('Dev', 'Atuação como desenvolvedor pleno'), 'Pleno');
  assert.equal(guessSeniority('Dev', 'Estágio em 2019; júnior em 2020'), null);
  assert.equal(guessSeniority('Dev junior', ''), 'Júnior');
  assert.equal(guessSeniority('Dev', 'Plenamente dedicado, seniority'), null);
  assert.equal(guessSeniority(null, null), null);
});

test('RB-BC-5: nome ou query já existente (sem diferenciar caixa) é pulado; segunda chamada não cria nada', () => {
  const all = suggestSearches(profile, []);
  const r = suggestSearches(profile, [{ name: 'desenvolvedor full stack', query: 'x' }, { name: 'Minha', query: 'DESENVOLVEDOR FULL STACK REACT' }]);
  assert.deepEqual(r.map(s => s.name), ['Desenvolvedor Full Stack python']);
  assert.deepEqual(suggestSearches(profile, all), []);
});
