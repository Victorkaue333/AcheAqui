export type Candidate = { skills: string[]; resumeText?: string | null; headline?: string | null };
export type Vacancy = { title: string; description: string };
const TERMS = ['python','fastapi','django','javascript','typescript','react','next.js','node.js','nestjs','postgresql','mysql','redis','docker','kubernetes','aws','azure','git','java','spring','c#','.net','php','laravel','vue','angular','graphql','rest','sql','figma','tailwind','html','css'];
function has(text:string, term:string):boolean {
  const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`,'i').test(text);
}
export function match(candidate:Candidate, vacancy:Vacancy){
 const desc=`${vacancy.title} ${vacancy.description}`;
 const required=TERMS.filter(t=>has(desc,t));
 const evidence=`${candidate.skills.join(' ')} ${candidate.resumeText??''} ${candidate.headline??''}`;
 const matched=required.filter(t=>has(evidence,t));
 const missing=required.filter(t=>!has(evidence,t));
 const score=required.length?Math.round(100*matched.length/required.length):0;
 return {score,algorithm:'keywords-v1',matched,missing,requirements:required,explanation:required.length?`Compatibilidade de palavras-chave: ${matched.length}/${required.length}. Não representa adequação integral à vaga.`:'Sem requisitos técnicos identificáveis; pontuação não calculável.',insufficientEvidence:required.length===0};
}
