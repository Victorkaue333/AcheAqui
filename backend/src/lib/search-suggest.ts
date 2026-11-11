// Buscas sugeridas a partir do currículo, determinísticas e sem IA. Contrato: docs/spec/features/busca-pelo-curriculo.md.
import {detectSkills} from './matching';
export type ProfileInput={headline?:string|null;skills:string[];location?:string|null;resumeText?:string|null};
export type SuggestedSearch={name:string;query:string;modality:'REMOTE';location:string;seniority:string|null;technologies:string[]};
// Ordem = prioridade quando o texto cita mais de um nível; só palavras explícitas (RB-BC-4).
const LEVELS:[string,RegExp][]=[['Estágio',/(^|[^\p{L}])(estágio|estagio|estagiári[oa]|estagiari[oa])(?![\p{L}])/iu],['Júnior',/(^|[^\p{L}])(júnior|junior)(?![\p{L}])/iu],['Pleno',/(^|[^\p{L}])pleno(?![\p{L}])/iu],['Sênior',/(^|[^\p{L}])(sênior|senior)(?![\p{L}])/iu]];
const levelsIn=(text:string)=>LEVELS.filter(([,re])=>re.test(text)).map(([l])=>l);
/** RB-BC-1: headline sem espaços extras e cortada no primeiro separador (",", "|", ";"). */
export function roleFrom(headline?:string|null){return (headline??'').split(/[,|;]/)[0].replace(/\s+/g,' ').trim()}
/** RB-BC-4: headline decide; texto do currículo só se citar exatamente um nível. */
export function guessSeniority(headline?:string|null,resumeText?:string|null){
 const h=levelsIn(headline??'');if(h.length)return h.length===1?h[0]:null;
 const r=levelsIn(resumeText??'');return r.length===1?r[0]:null;
}
/** RB-BC-2/3: skills confirmadas que são termos conhecidos, por nº de linhas do currículo que as citam (empate: ordem do perfil). */
export function rankSkills(skills:string[],resumeText?:string|null){
 const confirmed=[...new Set(skills.flatMap(s=>detectSkills(s)))]; // detectSkills só devolve termos de TERMS
 const lines=(resumeText??'').split(/\r?\n/).map(l=>detectSkills(l));
 const freq=(t:string)=>lines.filter(l=>l.includes(t)).length;
 return confirmed.map((t,i)=>({t,i,n:freq(t)})).sort((a,b)=>b.n-a.n||a.i-b.i).map(x=>x.t);
}
export function suggestSearches(profile:ProfileInput,existing:{name:string;query:string}[]):SuggestedSearch[]{
 const role=roleFrom(profile.headline);const ranked=rankSkills(profile.skills,profile.resumeText);
 const inRole=new Set(detectSkills(role));
 const queries=[role,...ranked.filter(t=>!inRole.has(t)).slice(0,2).map(t=>role?`${role} ${t}`:t)].filter(Boolean);
 const base={modality:'REMOTE' as const,location:profile.location?.trim()||'Brasil',seniority:guessSeniority(profile.headline,profile.resumeText),technologies:ranked.slice(0,5)};
 const taken=new Set(existing.flatMap(e=>[e.name,e.query]).map(s=>s.trim().toLowerCase()));
 const out:SuggestedSearch[]=[];
 for(const query of queries){const key=query.toLowerCase();if(taken.has(key))continue;taken.add(key);out.push({name:query,query,...base})}
 return out;
}
