import { test } from 'node:test';
import assert from 'node:assert/strict';
import mammoth from 'mammoth';
import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, next) => { try { return next(s, c); } catch (e) { if (s.startsWith('.')) return next(`${s}.ts`, c); throw e; } } });
const { resumeToDocx } = await import('./resume-docx.ts');

test('round-trip: DOCX gerado relido pelo mammoth mantém títulos e bullets', async () => {
  const content = 'Ana Souza\nDev\nana@exemplo.com\n\nRESUMO\nDesenvolvedora web.\n\nCOMPETÊNCIAS\n• Python\n• React\nAWS\n\nEXPERIÊNCIA\nPETROBRAS\n- Desenvolvi APIs';
  const buf = await resumeToDocx(content);
  assert.equal(buf.subarray(0, 2).toString('latin1'), 'PK');
  const { value } = await mammoth.extractRawText({ buffer: buf });
  for (const t of ['Ana Souza', 'RESUMO', 'COMPETÊNCIAS', 'EXPERIÊNCIA', 'Python', 'Desenvolvi APIs']) assert.ok(value.includes(t), t);
  const html = (await mammoth.convertToHtml({ buffer: buf })).value;
  assert.match(html, /<h1>RESUMO<\/h1>/);
  assert.match(html, /<li>Python<\/li>/);
  assert.doesNotMatch(html, /<h1>(AWS|PETROBRAS)<\/h1>/);
});
