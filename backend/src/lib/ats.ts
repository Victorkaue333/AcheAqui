// Checklist ATS determinístico (FR-CV-02). Estima como um ATS lê o TEXTO do currículo; não é o match (RB-AG-1).
import {detectSkills} from './matching';

export type AtsCheck = {id:string; label:string; ok:boolean; detail:string};
export type AtsResult = {score:number; checks:AtsCheck[]; presentTerms:string[]; missingTerms:string[]};
export type Section = 'resumo'|'experiencia'|'formacao'|'competencias';

const fold = (s:string) => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const HEADINGS:[Section,RegExp][] = [
 ['resumo',/^(resumo|sobre( mim)?|perfil( profissional)?|objetivo( profissional)?|summary|profile|about( me)?)$/],
 ['experiencia',/^(experiencias?( profissional| profissionais)?|historico profissional|(work |professional )?experience)$/],
 ['formacao',/^(formacao( academica)?|educacao|escolaridade|education)$/],
 ['competencias',/^(competencias( tecnicas)?|habilidades( tecnicas)?|skills|hard skills|tecnologias|conhecimentos( tecnicos)?|stack)$/],
];
/** Tipo de seção quando a linha é um título reconhecido ("## Experiência:", "FORMAÇÃO ACADÊMICA"); senão null. */
const bare=(line:string)=>fold(line).replace(/^[#*\s]+|[:\s]+$/g,'');
export function sectionOf(line:string):Section|null {
 const t=bare(line);
 if(!t||t.length>40)return null;
 return HEADINGS.find(([,re])=>re.test(t))?.[0]??null;
}
// Outros títulos aceitos como seção própria; linha em maiúsculas fora daqui (empresa, escola, sigla) é conteúdo.
const OTHER=/^(idiomas|linguas|languages|projetos( pessoais| relevantes)?|projects|certificacoes|certificados|certifications|cursos( complementares)?|courses|premios|awards|publicacoes|voluntariado|atividades( complementares| extracurriculares)?|interesses|referencias|informacoes adicionais|curriculo-base)$/;
/** Título de seção (reconhecido por sectionOf ou da lista OTHER). */
export const isHeading=(line:string)=>Boolean(sectionOf(line))||OTHER.test(bare(line));
const LABELS:Record<Section,string> = {resumo:'Resumo',experiencia:'Experiência',formacao:'Formação',competencias:'Competências'};
const EMAIL=/[\w.+-]+@[\w-]+\.[\w.-]+/;
// shortcut: telefone = 10 a 13 dígitos com separadores comuns; formatos estrangeiros longos podem falhar.
const PHONE=/(?:\+?\d{2}\s?)?\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}\b/;
const BULLET=/^\s*(?:[-•*▪●◦–]|\d+[.)])\s+/;
// shortcut: radicais de verbos de ação pt/en; amplie a lista quando aparecerem falsos negativos.
const ACTION=/^(desenvolv|implement|cri[eoa]|lider|reduz|aument|otimiz|automatiz|migr|projet|constru|gerenci|coorden|entreg|melhor|integr|mantive|manten|conduz|analis|configur|refator|test|document|trein|negoci|atu[eoa]|implant|estrutur|model|arquitet|escal|lanc|resolv|supervision|planej|desenh|padroniz|monitor|built|build|develop|led |lead|creat|design|reduc|increas|improv|automat|migrat|manag|deliver|optimi|launch|architect|maintain|integrat)/;
const RESULT=/\d+([.,]\d+)?\s?(%|x\b|k\b|mil\b|milh|min\b|minutos|horas|dias|segundos|ms\b|usu[aá]rios|clientes|pessoas|projetos|servi[cç]os|equipes?|users)|(R|US)\$\s?\d/i;

/** `jobText` ausente = currículo genérico do perfil: cobertura vira "termos reconhecidos" e `missingTerms` fica vazio. */
export function analyzeAts(text:string, jobText?:string|null):AtsResult {
 const lines=text.split(/\r?\n/).map(l=>l.trimEnd()).filter(l=>l.trim());
 const sections=new Set(lines.map(sectionOf).filter(Boolean));
 const words=(text.match(/[\p{L}\p{N}][\p{L}\p{N}.+#-]*/gu)||[]).length;
 const bullets=lines.filter(l=>BULLET.test(l));
 const actionBullets=bullets.filter(l=>ACTION.test(fold(l.replace(BULLET,'')))).length;
 const results=lines.filter(l=>RESULT.test(l)).length;
 const longLines=lines.filter(l=>l.length>300).length;
 const tableLines=lines.filter(l=>(l.match(/\|/g)||[]).length>=2||/\t.*\t/.test(l)||/\S {4,}\S.* {4,}\S/.test(l)).length;
 const presentTerms=detectSkills(text);
 const required=jobText?detectSkills(jobText):null;
 const missingTerms=required?required.filter(t=>!presentTerms.includes(t)):[];
 const coverage=required?(required.length?(required.length-missingTerms.length)/required.length:1):Math.min(presentTerms.length/3,1);
 const checks:(AtsCheck&{weight:number;credit?:number})[]=[
  {id:'email',label:'E-mail presente',ok:EMAIL.test(text),detail:EMAIL.test(text)?'E-mail encontrado.':'Inclua um e-mail no cabeçalho.',weight:10},
  {id:'phone',label:'Telefone presente',ok:PHONE.test(text),detail:PHONE.test(text)?'Telefone encontrado.':'Inclua um telefone com DDD no cabeçalho.',weight:10},
  ...(Object.keys(LABELS) as Section[]).map(s=>({id:`section-${s}`,label:`Seção "${LABELS[s]}"`,ok:sections.has(s),detail:sections.has(s)?'Título de seção encontrado.':`Adicione um título "${LABELS[s]}" em linha própria.`,weight:8})),
  {id:'terms',label:required?'Cobertura dos termos da vaga':'Termos técnicos reconhecíveis',ok:coverage>=(required?0.7:1),credit:coverage,
   detail:required?(required.length?`${required.length-missingTerms.length}/${required.length} termos da vaga no texto.${missingTerms.length?` Ausentes: ${missingTerms.join(', ')} (inclua só se você realmente tiver).`:''}`:'Vaga sem termos técnicos reconhecíveis.'):`${presentTerms.length} termo(s) reconhecido(s) no texto; sem vaga, não há termos ausentes.`,weight:20},
  {id:'length',label:'Tamanho entre 300 e 1200 palavras',ok:words>=300&&words<=1200,detail:`${words} palavra(s).`,weight:8},
  {id:'action-verbs',label:'Bullets com verbo de ação',ok:bullets.length>0&&actionBullets/bullets.length>=0.5,detail:bullets.length?`${actionBullets}/${bullets.length} bullet(s) começam com verbo de ação.`:'Nenhum bullet encontrado; descreva entregas em tópicos começando com verbo.',weight:7},
  {id:'results',label:'Números e resultados',ok:results>0,detail:results?`${results} linha(s) com número ou resultado.`:'Nenhum resultado mensurável (%, tempo, volume). Inclua só números reais.',weight:7},
  {id:'parseable',label:'Texto parseável (sem tabela/colunas)',ok:!longLines&&tableLines<3,detail:[longLines&&`${longLines} linha(s) com mais de 300 caracteres`,tableLines>=3&&`${tableLines} linha(s) parecem tabela ou colunas`].filter(Boolean).join('; ')||'Linhas curtas e sem colunas detectáveis.',weight:6},
 ];
 const score=Math.round(checks.reduce((sum,c)=>sum+c.weight*(c.credit??(c.ok?1:0)),0));
 return {score,checks:checks.map(({id,label,ok,detail})=>({id,label,ok,detail})),presentTerms,missingTerms};
}
