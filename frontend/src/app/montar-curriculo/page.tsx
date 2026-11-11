'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {api} from '@/lib/api';
import {Sparkles,Plus,Trash2,ArrowUp,ArrowDown,X,Download,FileText} from 'lucide-react';

// Contratos em docs/spec/features/montar-curriculo.md (RB-MC-*). Formulário guarda listas como texto (uma por linha) e datas AAAA-MM.
type Exp={company:string;role:string;start:string;end:string;current:boolean;location:string;bullets:string};
type Edu={institution:string;degree:string;field:string;start:string;end:string};
type Draft={step:number;name:string;email:string;headline:string;location:string;bio:string;about:string;experiences:Exp[];education:Edu[];languages:string;certifications:string;skills:string[];suggestions:string[]};
type StoredExp={company:string;role:string;start:string;end:string|null;current:boolean;location?:string;bullets:string[]};
type StoredEdu={institution:string;degree:string;field?:string;start?:string;end?:string};
type Profile={name:string;email:string|null;headline:string|null;location:string|null;bio:string|null;skills:string[];resumeText:string|null;experiences:{items?:StoredExp[]}|null;education:{items?:StoredEdu[];languages?:string[];certifications?:string[]}|null};
type Proposal={headline?:string;bio?:string;skills:string[];experiences:{items:StoredExp[]};education:{items:StoredEdu[];languages:string[];certifications:string[]}};

const KEY='ache-cv-builder';
const STEPS=['Sobre você','Experiências','Formação, idiomas e certificações','Competências','Revisão'];
const blankExp:Exp={company:'',role:'',start:'',end:'',current:false,location:'',bullets:''};
const blankEdu:Edu={institution:'',degree:'',field:'',start:'',end:''};
const empty:Draft={step:0,name:'',email:'',headline:'',location:'',bio:'',about:'',experiences:[],education:[],languages:'',certifications:'',skills:[],suggestions:[]};
const lines=(s:string)=>s.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
const norm=(s:string)=>s.trim().toLowerCase();
const toExp=(e:StoredExp):Exp=>({company:e.company,role:e.role,start:e.start,end:e.end??'',current:e.current,location:e.location??'',bullets:(e.bullets||[]).join('\n')});
const toEdu=(e:StoredEdu):Edu=>({institution:e.institution,degree:e.degree,field:e.field??'',start:e.start??'',end:e.end??''});
const fromProfile=(p:Profile):Draft=>({...empty,name:p.name,email:p.email??'',headline:p.headline??'',location:p.location??'',bio:p.bio??'',skills:p.skills||[],
 experiences:(p.experiences?.items??[]).map(toExp),education:(p.education?.items??[]).map(toEdu),languages:(p.education?.languages??[]).join('\n'),certifications:(p.education?.certifications??[]).join('\n')});
const store={ // localStorage pode estar bloqueado (aba privada); rascunho é conveniência, não persistência.
 get:():Draft|null=>{try{const v=localStorage.getItem(KEY);return v?{...empty,...JSON.parse(v)}:null}catch{return null}},
 set:(d:Draft)=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{}},
 clear:()=>{try{localStorage.removeItem(KEY)}catch{}},
};

export default function MontarCurriculo(){
 const[d,setD]=useState<Draft>(empty);
 const[profile,setProfile]=useState<Profile|null>(null);
 const[dirty,setDirty]=useState(false);
 const[restored,setRestored]=useState(false);
 const[message,setMessage]=useState('');
 const[busy,setBusy]=useState<''|'ai'|'save'>('');
 const[saved,setSaved]=useState('');
 const[manual,setManual]=useState('');
 const heading=useRef<HTMLHeadingElement>(null);
 const moved=useRef(false);
 const touched=useRef(false); // edição antes do GET terminar não é sobrescrita pelo perfil

 useEffect(()=>{
  const draft=store.get();
  if(draft){setD(draft);setRestored(true)}
  api<Profile|null>('profile').then(p=>{setProfile(p);if(p&&!draft&&!touched.current)setD(fromProfile(p))}).catch(e=>setMessage((e as Error).message));
 },[]);
 // Só grava depois de uma edição do usuário, para o primeiro render (vazio) não sobrescrever o rascunho.
 useEffect(()=>{if(dirty)store.set(d)},[d,dirty]);
 useEffect(()=>{if(moved.current)heading.current?.focus()},[d.step]);

 const change=(fn:(x:Draft)=>Draft)=>{touched.current=true;setD(fn);setDirty(true);setSaved('')};
 const set=<K extends keyof Draft>(k:K,v:Draft[K])=>change(x=>({...x,[k]:v}));
 const go=(step:number)=>{moved.current=true;setMessage('');setD(x=>({...x,step}))};
 const setExp=(i:number,patch:Partial<Exp>)=>change(x=>({...x,experiences:x.experiences.map((e,j)=>j===i?{...e,...patch}:e)}));
 const setEdu=(i:number,patch:Partial<Edu>)=>change(x=>({...x,education:x.education.map((e,j)=>j===i?{...e,...patch}:e)}));
 const moveExp=(i:number,to:number)=>change(x=>{const a=[...x.experiences];[a[i],a[to]]=[a[to],a[i]];return {...x,experiences:a}});
 const confirm=(skill:string)=>change(x=>x.skills.some(s=>norm(s)===norm(skill))?x:{...x,skills:[...x.skills,skill.trim()],suggestions:x.suggestions.filter(s=>norm(s)!==norm(skill))});
 const suggest=(terms:string[])=>change(x=>({...x,suggestions:[...new Set([...x.suggestions,...terms])].filter(t=>!x.skills.some(s=>norm(s)===norm(t)))}));

 function discard(){store.clear();setRestored(false);setDirty(false);setD(profile?fromProfile(profile):empty);setMessage('Rascunho descartado.')}

 async function organize(){
  setBusy('ai');setMessage('');
  try{
   // fetch direto: em 503/502 o corpo ainda traz detectedSkills, que api() descartaria.
   const r=await fetch('/api/proxy/profile/extract',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:d.about}),cache:'no-store'});
   const j=await r.json().catch(()=>({})) as {error?:string;detectedSkills?:string[];proposal?:Proposal};
   const p=j.proposal;
   if(r.ok&&p){
    change(x=>({...x,headline:x.headline||p.headline||'',bio:x.bio||p.bio||'',
     experiences:[...x.experiences,...p.experiences.items.map(toExp)],education:[...x.education,...p.education.items.map(toEdu)],
     languages:[x.languages,...p.education.languages].filter(Boolean).join('\n'),certifications:[x.certifications,...p.education.certifications].filter(Boolean).join('\n')}));
    setMessage('Proposta aplicada como rascunho: revise cada passo. Nada foi salvo e competências só entram se você confirmar.');
   }else setMessage(`${j.error||'Não foi possível organizar com IA'}. Preencha os passos manualmente${j.detectedSkills?.length?'; as tecnologias reconhecidas no texto estão no passo Competências':''}.`);
   suggest([...(j.detectedSkills??[]),...(p?.skills??[])]);
  }catch{setMessage('API indisponível. Preencha os passos manualmente.')}
  finally{setBusy('')}
 }

 function problem():[number,string]|null{
  if(!d.name.trim())return [0,'Informe seu nome.'];
  const e=d.experiences.findIndex(x=>!x.company.trim()||!x.role.trim()||!x.start);
  if(e>=0)return [1,`Experiência ${e+1}: preencha empresa, cargo e início.`];
  const b=d.experiences.findIndex(x=>!x.current&&x.end&&x.end<x.start);
  if(b>=0)return [1,`Experiência ${b+1}: o fim é anterior ao início.`];
  const f=d.education.findIndex(x=>!x.institution.trim()||!x.degree.trim());
  if(f>=0)return [2,`Formação ${f+1}: preencha instituição e curso.`];
  return null;
 }

 async function save(){
  const p=problem();if(p){go(p[0]);setMessage(p[1]);return}
  setBusy('save');setMessage('');
  try{
   const body={name:d.name,email:d.email,headline:d.headline,location:d.location,bio:d.bio,skills:d.skills,renderResume:true,
    experiences:{items:d.experiences.map(e=>({company:e.company,role:e.role,start:e.start,end:e.current?null:e.end||null,current:e.current,location:e.location||undefined,bullets:lines(e.bullets)}))},
    education:{items:d.education.map(e=>({institution:e.institution,degree:e.degree,field:e.field||undefined,start:e.start||undefined,end:e.end||undefined})),languages:lines(d.languages),certifications:lines(d.certifications)}};
   const saved=await api<Profile>('profile',{method:'PUT',body:JSON.stringify(body)});
   store.clear();setDirty(false);setRestored(false);setProfile(saved);setSaved(saved.resumeText||'');
   try{const r=await api<{evaluated:number;compatible:number}>('matches/recompute',{method:'POST',body:'{}'});setMessage(`Currículo-base salvo. ${r.evaluated} vaga(s) avaliada(s), ${r.compatible} compatível(is).`)}
   catch{setMessage('Currículo-base salvo, mas a compatibilidade não foi recalculada. Tente em Currículos.')}
  }catch(e){setMessage((e as Error).message)}
  finally{setBusy('')}
 }

 const overwrites=Boolean(profile?.resumeText&&!profile.experiences?.items?.length);
 const last=d.step===STEPS.length-1;
 return <div className="max-w-3xl space-y-6">
  <div><h1 className="text-3xl font-bold">Montar currículo</h1><p className="muted mt-1">Monte seu currículo-base passo a passo. Ele é usado no matching, no checklist ATS e nos currículos por vaga. Nada é inventado: só entra o que você escrever ou confirmar.</p></div>
  {restored&&<div className="panel p-4 flex flex-wrap items-center gap-3 text-sm"><span>Rascunho restaurado deste navegador.</span><button type="button" className="btn-secondary text-sm" onClick={discard}>Descartar rascunho</button></div>}
  <nav aria-label="Etapas do currículo"><ol className="flex flex-wrap gap-2">{STEPS.map((s,i)=><li key={s}><button type="button" aria-current={i===d.step?'step':undefined} className={`${i===d.step?'btn':'btn-secondary'} text-sm`} onClick={()=>go(i)}>{i+1}. {s}</button></li>)}</ol></nav>
  <form className="panel p-6 space-y-4" onSubmit={e=>{e.preventDefault();if(last)save();else go(d.step+1)}}>
   <h2 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">Passo {d.step+1} de {STEPS.length}: {STEPS[d.step]}</h2>

   {d.step===0&&<>
    <div className="grid md:grid-cols-2 gap-4">
     <label className="block text-sm font-medium">Nome completo<input className="field mt-2" required value={d.name} onChange={e=>set('name',e.target.value)}/></label>
     <label className="block text-sm font-medium">E-mail<input className="field mt-2" type="email" value={d.email} onChange={e=>set('email',e.target.value)}/></label>
     <label className="block text-sm font-medium">Cargo ou título<input className="field mt-2" value={d.headline} onChange={e=>set('headline',e.target.value)} placeholder="Desenvolvedora Full Stack"/></label>
     <label className="block text-sm font-medium">Localização<input className="field mt-2" value={d.location} onChange={e=>set('location',e.target.value)} placeholder="São Paulo, SP"/></label>
    </div>
    <label className="block text-sm font-medium">Resumo profissional<textarea className="field mt-2" rows={3} value={d.bio} onChange={e=>set('bio',e.target.value)}/></label>
    <div className="space-y-2 border-t pt-4" style={{borderColor:'var(--line)'}}>
     <label className="block text-sm font-medium">Me fala sobre você (opcional)<textarea className="field mt-2" rows={7} maxLength={12000} value={d.about} onChange={e=>set('about',e.target.value)} placeholder="Onde trabalhou, o que fez, quando, o que estudou, idiomas, tecnologias... Escreva do seu jeito."/></label>
     <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" disabled={busy==='ai'||!d.about.trim()} onClick={organize}><Sparkles size={14} aria-hidden/>{busy==='ai'?'Organizando...':'Organizar com IA'}</button>
     <p className="muted text-xs">A IA local só propõe; você revisa tudo antes de salvar. Sem IA, preencha os passos à mão.</p>
    </div>
   </>}

   {d.step===1&&<>
    {d.experiences.length===0&&<p className="muted text-sm">Nenhuma experiência ainda.</p>}
    {d.experiences.map((x,i)=><fieldset key={i} className="panel p-4 space-y-3">
     <legend className="px-1 text-sm font-bold">Experiência {i+1}</legend>
     <div className="grid md:grid-cols-2 gap-3">
      <label className="block text-sm font-medium">Empresa<input className="field mt-1" required value={x.company} onChange={e=>setExp(i,{company:e.target.value})}/></label>
      <label className="block text-sm font-medium">Cargo<input className="field mt-1" required value={x.role} onChange={e=>setExp(i,{role:e.target.value})}/></label>
      <label className="block text-sm font-medium">Início<input className="field mt-1" type="month" required value={x.start} onChange={e=>setExp(i,{start:e.target.value})}/></label>
      <label className="block text-sm font-medium">Fim<input className="field mt-1" type="month" min={x.start||undefined} disabled={x.current} value={x.current?'':x.end} onChange={e=>setExp(i,{end:e.target.value})}/></label>
      <label className="block text-sm font-medium">Local (opcional)<input className="field mt-1" value={x.location} onChange={e=>setExp(i,{location:e.target.value})}/></label>
      <label className="flex items-center gap-2 text-sm font-medium self-end pb-3"><input type="checkbox" checked={x.current} onChange={e=>setExp(i,{current:e.target.checked,end:''})}/>Trabalho aqui atualmente</label>
     </div>
     <label className="block text-sm font-medium">Conquistas e atividades (uma por linha)<textarea className="field mt-1" rows={4} value={x.bullets} onChange={e=>setExp(i,{bullets:e.target.value})} placeholder="Reduzi o tempo de deploy de 40 para 10 minutos"/></label>
     <div className="flex flex-wrap gap-2">
      <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" disabled={i===0} onClick={()=>moveExp(i,i-1)} aria-label={`Mover experiência ${i+1} para cima`}><ArrowUp size={14} aria-hidden/>Subir</button>
      <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" disabled={i===d.experiences.length-1} onClick={()=>moveExp(i,i+1)} aria-label={`Mover experiência ${i+1} para baixo`}><ArrowDown size={14} aria-hidden/>Descer</button>
      <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>change(y=>({...y,experiences:y.experiences.filter((_,j)=>j!==i)}))} aria-label={`Remover experiência ${i+1}`}><Trash2 size={14} aria-hidden/>Remover</button>
     </div>
    </fieldset>)}
    <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>change(x=>({...x,experiences:[...x.experiences,{...blankExp}]}))}><Plus size={14} aria-hidden/>Adicionar experiência</button>
    <p className="muted text-xs">No currículo, as experiências saem da mais recente para a mais antiga; a ordem daqui só desempata datas iguais.</p>
   </>}

   {d.step===2&&<>
    {d.education.map((x,i)=><fieldset key={i} className="panel p-4 space-y-3">
     <legend className="px-1 text-sm font-bold">Formação {i+1}</legend>
     <div className="grid md:grid-cols-2 gap-3">
      <label className="block text-sm font-medium">Instituição<input className="field mt-1" required value={x.institution} onChange={e=>setEdu(i,{institution:e.target.value})}/></label>
      <label className="block text-sm font-medium">Curso ou grau<input className="field mt-1" required value={x.degree} onChange={e=>setEdu(i,{degree:e.target.value})} placeholder="Bacharelado"/></label>
      <label className="block text-sm font-medium">Área (opcional)<input className="field mt-1" value={x.field} onChange={e=>setEdu(i,{field:e.target.value})} placeholder="Ciência da Computação"/></label>
      <div className="grid grid-cols-2 gap-3">
       <label className="block text-sm font-medium">Início<input className="field mt-1" type="month" value={x.start} onChange={e=>setEdu(i,{start:e.target.value})}/></label>
       <label className="block text-sm font-medium">Fim<input className="field mt-1" type="month" min={x.start||undefined} value={x.end} onChange={e=>setEdu(i,{end:e.target.value})}/></label>
      </div>
     </div>
     <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>change(y=>({...y,education:y.education.filter((_,j)=>j!==i)}))} aria-label={`Remover formação ${i+1}`}><Trash2 size={14} aria-hidden/>Remover</button>
    </fieldset>)}
    <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>change(x=>({...x,education:[...x.education,{...blankEdu}]}))}><Plus size={14} aria-hidden/>Adicionar formação</button>
    <div className="grid md:grid-cols-2 gap-4">
     <label className="block text-sm font-medium">Idiomas (um por linha)<textarea className="field mt-2" rows={4} value={d.languages} onChange={e=>set('languages',e.target.value)} placeholder="Inglês avançado"/></label>
     <label className="block text-sm font-medium">Certificações (uma por linha)<textarea className="field mt-2" rows={4} value={d.certifications} onChange={e=>set('certifications',e.target.value)}/></label>
    </div>
   </>}

   {d.step===3&&<>
    <div><p className="text-sm font-medium">Competências confirmadas</p>
     {d.skills.length===0?<p className="muted text-sm mt-2">Nenhuma ainda.</p>:<ul className="flex flex-wrap gap-2 mt-2">{d.skills.map(s=><li key={s}><span className="chip chip-hit inline-flex items-center gap-1">{s}<button type="button" aria-label={`Remover ${s}`} onClick={()=>change(x=>({...x,skills:x.skills.filter(y=>y!==s)}))}><X size={12} aria-hidden/></button></span></li>)}</ul>}
    </div>
    {d.suggestions.length>0&&<div><p className="text-sm font-medium">Sugestões (confirme só o que você domina)</p>
     <ul className="flex flex-wrap gap-2 mt-2">{d.suggestions.map(s=><li key={s}><button type="button" className="chip inline-flex items-center gap-1" aria-label={`Confirmar ${s}`} onClick={()=>confirm(s)}><Plus size={12} aria-hidden/>{s}</button></li>)}</ul>
    </div>}
    <div className="flex gap-2 items-end">
     <label className="block text-sm font-medium flex-1">Adicionar competência<input className="field mt-2" value={manual} onChange={e=>setManual(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(manual.trim()){confirm(manual);setManual('')}}}} placeholder="Python"/></label>
     <button type="button" className="btn-secondary" disabled={!manual.trim()} onClick={()=>{confirm(manual);setManual('')}}>Adicionar</button>
    </div>
   </>}

   {d.step===4&&<>
    <ul className="text-sm space-y-1">
     <li><strong>{d.name||'Sem nome'}</strong>{d.headline&&` · ${d.headline}`}</li>
     <li>{d.experiences.length} experiência(s), {d.education.length} formação(ões), {lines(d.languages).length} idioma(s), {lines(d.certifications).length} certificação(ões), {d.skills.length} competência(s)</li>
    </ul>
    {!saved&&<p className="text-sm" role="note">Ao salvar, o texto do currículo-base usado em Currículos, no ATS e nos currículos por vaga passa a ser gerado a partir destes passos.{overwrites&&<strong> Você já tem um texto de currículo importado; ele será substituído.</strong>}</p>}
    {saved&&<div className="space-y-3">
     <h3 className="font-bold inline-flex items-center gap-2"><FileText size={16} aria-hidden/>Currículo-base gerado</h3>
     <pre className="panel p-4 whitespace-pre-wrap text-sm overflow-auto max-h-[28rem]">{saved}</pre>
     <div className="flex flex-wrap gap-3 items-center">
      <a className="btn-secondary text-sm inline-flex items-center gap-1" href="/api/proxy/profile/export?format=txt" download><Download size={14} aria-hidden/>Baixar .txt</a>
      <Link className="text-sm font-bold text-accent" href="/curriculos">Preparar por vaga</Link>
     </div>
    </div>}
   </>}

   <div className="flex flex-wrap items-center gap-3 pt-2">
    {d.step>0&&<button type="button" className="btn-secondary" onClick={()=>go(d.step-1)}>Voltar</button>}
    <button className="btn" disabled={busy==='save'}>{last?(busy==='save'?'Salvando...':saved?'Salvar novamente':'Salvar e gerar currículo-base'):'Próximo'}</button>
   </div>
   <p role="status" aria-live="polite" className="muted text-sm">{message}</p>
  </form>
 </div>;
}
