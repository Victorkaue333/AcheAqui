export type Candidate = { skills: string[]; headline?: string | null };
export type Vacancy = { title: string; description: string };
// Termo canônico -> sinônimos. Para reconhecer uma skill nova, adicione uma linha (RB-CV-4).
// Evite sinônimos curtos que casam dentro de outro termo (ex.: "js" casaria em "next.js").
export const SKILLS: Record<string,string[]> = {
  python:[],fastapi:[],django:[],flask:[],javascript:['ecmascript'],typescript:[],react:['react.js','reactjs'],'next.js':['nextjs'],
  'node.js':['node','nodejs'],nestjs:['nest.js'],postgresql:['postgres'],mysql:[],mongodb:['mongo'],redis:[],
  docker:[],kubernetes:['k8s'],terraform:[],aws:['amazon web services'],azure:[],gcp:['google cloud'],linux:[],git:[],
  java:[],spring:['spring boot'],kotlin:[],swift:[],flutter:[],'c#':['csharp'],'.net':['dotnet'],php:[],laravel:[],ruby:[],rails:['ruby on rails'],
  rust:[],golang:[],vue:['vue.js','vuejs'],angular:[],graphql:[],rest:['restful'],sql:[],figma:[],tailwind:['tailwindcss'],html:['html5'],css:['css3'],
};
export const TERMS = Object.keys(SKILLS);
// [PRECISA ESCLARECER: limiar mínimo de compatibilidade] (RB-CV-5)
export const MIN_SCORE = 1;
function has(text:string, term:string):boolean {
  const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`,'i').test(text);
}
const mentions=(text:string, term:string)=>[term,...SKILLS[term]].some(t=>has(text,t));
/** Termos conhecidos presentes no texto. São sugestões não verificadas até o usuário confirmar (CON-04). */
export function detectSkills(text:string){ return TERMS.filter(t=>mentions(text,t)); }
export function match(candidate:Candidate, vacancy:Vacancy){
 const desc=`${vacancy.title} ${vacancy.description}`;
 const required=TERMS.filter(t=>mentions(desc,t));
 // Evidência = só skills confirmadas + headline. O texto do currículo não pontua (AC-02 / RB-CV-1).
 const evidence=`${candidate.skills.join(' ')} ${candidate.headline??''}`;
 const matched=required.filter(t=>mentions(evidence,t));
 const missing=required.filter(t=>!mentions(evidence,t));
 const score=required.length?Math.round(100*matched.length/required.length):0;
 return {score,algorithm:'keywords-v1',matched,missing,requirements:required,explanation:required.length?`Compatibilidade de palavras-chave: ${matched.length}/${required.length}. Não representa adequação integral à vaga.`:'Sem requisitos técnicos identificáveis; pontuação não calculável.',insufficientEvidence:required.length===0};
}
