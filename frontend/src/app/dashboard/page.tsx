'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {api} from '@/lib/api';
import {useEvents} from '@/lib/useEvents';
import {SAVED_CHANGED} from '@/components/shell';
import {BriefcaseBusiness,Target,Search,Send,ExternalLink,ArrowRight,ArrowUp,Clock,Plus,SlidersHorizontal,Bookmark,Binoculars,MapPin,ChevronRight,Pause,Play,BadgeCheck,RefreshCw} from 'lucide-react';

type Stats={jobs:number;searches:number;activeSearches:number;applications:number;matches:number;saved:number;inProgress:number;jobsLast7Days:number;matchesLast7Days:number;lastRun:{status:string;startedAt:string;finishedAt:string|null;error:string|null}|null};
type Job={id:string;title:string;company:string;url:string;location:string|null;modality:string|null};
type Match={id:string;score:number;job:Job;explanation?:{requirements?:string[];matched?:string[]}};
type SearchItem={id:string;name:string;query:string;modality:string;intervalHours:number;enabled:boolean;runRequestedAt?:string|null};
type Application={id:string;jobId:string;status:string};
const MODALITY:Record<string,string>={REMOTE:'Remoto',HYBRID:'Híbrido',ONSITE:'Presencial'};
const LEVELS=['Estágio','Júnior','Pleno','Sênior'];
const when=(iso:string)=>new Date(iso).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});

// Animates from the previous value to the new one (SSE updates); the initial load does not animate.
function Count({value}:{value:number}){
 const[shown,setShown]=useState(value);const prev=useRef(value);const[bump,setBump]=useState(0);
 useEffect(()=>{
  const from=prev.current;prev.current=value;
  if(from===value)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setShown(value);return}
  setBump(b=>b+1);const start=performance.now();let raf=0;
  const step=(t:number)=>{const k=Math.min(1,(t-start)/600);setShown(Math.round(from+(value-from)*(1-(1-k)**3)));if(k<1)raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);return()=>cancelAnimationFrame(raf);
 },[value]);
 return <span key={bump} className={bump?'count-bump':undefined}>{shown}</span>;
}

export default function Dashboard(){
 const[stats,setStats]=useState<Stats|null>(null);
 const[matches,setMatches]=useState<Match[]>([]);
 const[needsProfile,setNeedsProfile]=useState(false);
 const[recent,setRecent]=useState<Job[]>([]);
 const[searches,setSearches]=useState<SearchItem[]>([]);
 const[apps,setApps]=useState<Application[]>([]);
 const[error,setError]=useState('');
 const[form,setForm]=useState({query:'',modality:'REMOTE',seniority:'',location:'Brasil'});
 const[message,setMessage]=useState('');
 const[runMessage,setRunMessage]=useState('');
 const[busy,setBusy]=useState(false);
 const[fresh,setFresh]=useState<Set<string>>(new Set());const freshTimer=useRef<ReturnType<typeof setTimeout>>(undefined);
 const loadSearches=()=>api<SearchItem[]>('searches').then(setSearches).catch(e=>setError(e.message));
 const loadStats=()=>api<Stats>('stats').then(setStats).catch(e=>setError(e.message));
 const loadApps=()=>api<Application[]>('applications').then(setApps).catch(e=>setError(e.message));
 const loadJobs=()=>{
  api<Match[]>('matches').then(m=>{setMatches(m);setNeedsProfile(false)}).catch(e=>{if(/perfil/i.test(e.message))setNeedsProfile(true);else setError(e.message)});
  api<{items:Job[]}>('jobs?page=1&sort=recent').then(r=>setRecent(r.items.slice(0,5))).catch(e=>setError(e.message));
 };
 useEffect(()=>{
  // Each block loads on its own so one failure does not blank the page.
  loadStats();loadApps();loadSearches();loadJobs();
 },[]);
 useEvents({
  jobs:e=>{loadStats();loadJobs();setFresh(new Set(e.latestIds));clearTimeout(freshTimer.current);freshTimer.current=setTimeout(()=>setFresh(new Set()),6000)},
  run:()=>{loadStats();loadSearches()},
  applications:()=>{loadStats();loadApps()},
  reconnect:()=>{loadStats();loadApps();loadSearches();loadJobs()},
 });
 async function createSearch(e:React.FormEvent){
  e.preventDefault();setBusy(true);setMessage('');
  const {seniority,...rest}=form;
  try{await api('searches',{method:'POST',body:JSON.stringify({name:form.query,...rest,...(seniority?{seniority}:{})})});setForm(f=>({...f,query:''}));setMessage('Busca criada. A coleta é feita pelo worker opcional.');loadSearches();loadStats()}
  catch(err){setMessage((err as Error).message)}finally{setBusy(false)}
 }
 async function toggleSave(jobId:string){
  const app=apps.find(a=>a.jobId===jobId);
  try{
   if(app)await api(`applications?id=${encodeURIComponent(app.id)}`,{method:'DELETE'});
   else await api('applications',{method:'POST',body:JSON.stringify({jobId})});
   await Promise.all([loadApps(),loadStats()]);window.dispatchEvent(new Event(SAVED_CHANGED));
  }catch(err){setError((err as Error).message)}
 }
 async function toggleSearch(s:SearchItem){
  try{await api('searches',{method:'PATCH',body:JSON.stringify({id:s.id,enabled:!s.enabled})});loadSearches();loadStats()}
  catch(err){setError((err as Error).message)}
 }
 async function runNow(s:SearchItem){
  setRunMessage('');
  try{await api('searches/run',{method:'POST',body:JSON.stringify({id:s.id})});setRunMessage(`Execução de "${s.name}" solicitada; o worker coleta na próxima verificação.`);loadSearches()}
  catch(err){setRunMessage((err as Error).message)}
 }
 const metrics=[
  {name:'Vagas encontradas',value:stats?.jobs,icon:BriefcaseBusiness,pill:stats?.jobsLast7Days?`+${stats.jobsLast7Days} em 7 dias`:null,info:false},
  {name:'Compatíveis',value:stats?.matches,icon:Target,pill:stats?.matchesLast7Days?`+${stats.matchesLast7Days} em 7 dias`:null,info:false},
  {name:'Vagas salvas',value:stats?.saved,icon:Bookmark,pill:null,info:false},
  {name:'Candidaturas',value:stats?stats.applications-stats.saved:undefined,icon:Send,pill:stats?.inProgress?`${stats.inProgress} em andamento`:null,info:true},
 ];
 const recommended=matches.length>0;
 const rows=recommended
  ?matches.map(m=>({...m.job,score:m.score as number|null,tags:(m.explanation?.requirements??[]).slice(0,5),hits:new Set((m.explanation?.matched??[]).map(t=>t.toLowerCase()))}))
  :recent.map(j=>({...j,score:null as number|null,tags:[] as string[],hits:new Set<string>()}));
 const run=stats?.lastRun;
 return <div className="space-y-7">
  <header className="flex flex-wrap items-end justify-between gap-3">
   <div><h1 className="text-3xl font-bold">Dashboard</h1><p className="muted mt-1">Visão geral das suas oportunidades</p></div>
   <p className="muted text-sm" aria-live="polite">{run?`Última coleta: ${when(run.startedAt)} · ${run.status}${run.error?` · ${run.error}`:''}`:'Nenhuma coleta executada ainda'}</p>
  </header>
  {error&&<p role="alert" className="text-red-500">{error}. Verifique o backend e o banco de dados.</p>}
  <div className="grid xl:grid-cols-[1fr_380px] gap-6 items-start">
   <div className="space-y-6 min-w-0">
    <div className="stagger grid grid-cols-2 lg:grid-cols-4 gap-4">
     {metrics.map(m=><div key={m.name} className="panel p-5">
      <m.icon size={28} className="text-accent" aria-hidden="true"/>
      <p className="text-3xl font-bold mt-3">{m.value!==undefined?<Count value={m.value}/>:error?'—':<span className="skeleton inline-block h-8 w-16 align-middle" aria-label="Carregando"/>}</p>
      <p className="text-sm mt-1">{m.name}</p>
      {m.pill&&<span className={`pill mt-3${m.info?' pill-info':''}`}>{m.info?<Clock size={14} aria-hidden="true"/>:<ArrowUp size={14} aria-hidden="true"/>}{m.pill}</span>}
     </div>)}
    </div>
    <section className="space-y-4">
     <div className="flex items-start justify-between gap-3">
      <div><h2 className="font-bold text-xl">{recommended?'Vagas recomendadas para você':'Vagas recentes'}</h2><p className="muted text-sm">{recommended?'Com base no seu perfil, buscas e preferências.':'Últimas vagas cadastradas. A compatibilidade aparece depois de calcular o match com o seu perfil.'}</p></div>
      <Link className="text-sm font-bold inline-flex items-center gap-1 shrink-0" href="/vagas">Ver todas <ArrowRight size={16}/></Link>
     </div>
     {needsProfile&&<div className="rounded-xl p-4 text-sm" style={{background:'var(--brand-soft)'}}>Cadastre seu perfil para receber recomendações. <Link className="font-bold text-accent" href="/perfil">Completar perfil</Link></div>}
     <div className="stagger space-y-3">
      {rows.map(j=>{const app=apps.find(a=>a.jobId===j.id);const locked=!!app&&app.status!=='SAVED';const isNew=fresh.has(j.id);return <article key={j.id} className={`job-row${isNew?' job-new':''}`}>
       <span className="metric-icon"><BriefcaseBusiness size={20}/></span>
       <div className="min-w-0 flex-1">
        <h3 className="font-bold truncate">{isNew&&<span className="chip chip-new mr-2 align-middle">Nova</span>}{j.title}</h3>
        <p className="muted text-sm truncate">{[j.company,j.location,j.modality&&(MODALITY[j.modality]??j.modality)].filter((v,i,a)=>{const k=(s:string)=>s.toLowerCase().split(',')[0].trim();return v&&a.findIndex(x=>x&&k(x)===k(v))===i}).join(' · ')}</p>
        {(j.score!==null||j.tags.length>0)&&<div className="flex flex-wrap items-center gap-2 mt-2">
         {j.score!==null&&<span className="badge !inline-flex items-center gap-1"><BadgeCheck size={13} aria-hidden="true"/>{j.score}% Match</span>}
         {j.tags.map(t=><span key={t} className={`chip${j.hits.has(t.toLowerCase())?' chip-hit':''}`} title={j.hits.has(t.toLowerCase())?'Presente no seu perfil':'Ausente no seu perfil'}>{t}</span>)}
        </div>}
       </div>
       <button type="button" className="icon-btn text-accent shrink-0" onClick={()=>toggleSave(j.id)} disabled={locked} aria-pressed={!!app} aria-label={locked?`${j.title}: já está em candidaturas`:app?`Remover ${j.title} das vagas salvas`:`Salvar ${j.title}`} title={locked?'Já está em candidaturas':app?'Remover das salvas':'Salvar vaga'}><Bookmark size={20} fill={app?'currentColor':'none'}/></button>
       <a className="btn text-sm inline-flex items-center gap-1 shrink-0" href={j.url} target="_blank" rel="noopener noreferrer">Ver vaga <ExternalLink size={14}/></a>
      </article>})}
      {!recommended&&recent.length===0&&<div className="rounded-xl p-6 text-center" style={{background:'var(--subtle)'}}><p className="font-bold">Nenhuma vaga ainda</p><p className="muted text-sm mt-1">Cadastre uma vaga ou crie uma busca para o worker coletar.</p><div className="flex justify-center gap-3 mt-4"><Link className="btn text-sm" href="/vagas">Adicionar vaga</Link><Link className="btn-secondary text-sm inline-flex items-center gap-2" href="/buscas"><Plus size={14}/> Criar busca</Link></div></div>}
     </div>
    </section>
   </div>
   <aside className="space-y-5">
    <form onSubmit={createSearch} className="panel p-6 space-y-4">
     <div className="flex items-center gap-3"><span className="metric-icon"><Binoculars size={22}/></span><div><h2 className="font-bold text-lg">Explorar vagas</h2><p className="muted text-sm">Crie uma busca para a coleta encontrar novas oportunidades.</p></div></div>
     <label className="block text-sm font-semibold">Buscar por cargo ou palavra-chave
      <span className="relative block mt-2"><Search size={16} className="muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true"/><input required className="field !pl-9" placeholder="Ex.: Desenvolvedor, Python, Remoto..." value={form.query} onChange={e=>setForm(f=>({...f,query:e.target.value}))}/></span>
     </label>
     <div className="grid grid-cols-2 gap-4">
      <fieldset><legend className="text-sm font-semibold mb-2">Modalidade</legend><div className="space-y-2">
       {Object.entries(MODALITY).map(([k,v])=><label key={k} className="check-option"><input type="radio" name="modality" value={k} checked={form.modality===k} onChange={()=>setForm(f=>({...f,modality:k}))}/>{v}</label>)}
      </div></fieldset>
      <label className="block text-sm font-semibold">Nível<select className="field mt-2" value={form.seniority} onChange={e=>setForm(f=>({...f,seniority:e.target.value}))}><option value="">Qualquer nível</option>{LEVELS.map(l=><option key={l} value={l}>{l}</option>)}</select></label>
     </div>
     <label className="block text-sm font-semibold">Localização
      <span className="relative block mt-2"><MapPin size={16} className="muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true"/><input className="field !pl-9" value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))}/></span>
     </label>
     <Link href="/buscas" className="flex items-center gap-3 py-3 border-y text-sm font-medium" style={{borderColor:'var(--line)'}}><SlidersHorizontal size={18} aria-hidden="true"/><span className="flex-1">Mais filtros</span><ChevronRight size={18} aria-hidden="true"/></Link>
     <button className="btn w-full inline-flex items-center justify-center gap-2" disabled={busy}><Search size={16}/>{busy?'Salvando...':'Buscar vagas'}</button>
     <p role="status" className="muted text-sm">{message}</p>
    </form>
    <div className="panel p-6 space-y-3">
     <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="metric-icon"><SlidersHorizontal size={20}/></span><div><h2 className="font-bold text-lg">Minhas buscas</h2><p className="muted text-sm">Gerencie suas buscas ativas.</p></div></div><Link className="btn-secondary text-sm inline-flex items-center gap-1 shrink-0 text-accent font-bold" style={{borderColor:'#ff783d'}} href="/buscas"><Plus size={14}/> Nova busca</Link></div>
     {searches.slice(0,4).map(s=><div key={s.id} className="flex items-center gap-3 py-2 border-t" style={{borderColor:'var(--line)'}}>
      <span className="metric-icon !p-2"><Search size={16}/></span>
      <div className="min-w-0 flex-1"><p className="font-bold truncate">{s.name}</p><p className="muted text-sm truncate">{s.query} · {MODALITY[s.modality]??s.modality} · A cada {s.intervalHours}h</p></div>
      {s.runRequestedAt?<span className="chip">Na fila</span>:<span className={s.enabled?'badge':'chip'}>{s.enabled?'Ativa':'Pausada'}</span>}
      <button type="button" className="icon-btn !w-8 !h-8 shrink-0" onClick={()=>runNow(s)} disabled={!!s.runRequestedAt} aria-label={`Executar agora a busca ${s.name}`} title={s.runRequestedAt?'Execução já solicitada':'Executar agora'}><RefreshCw size={16}/></button>
      <button type="button" className="icon-btn !w-8 !h-8 shrink-0" onClick={()=>toggleSearch(s)} aria-pressed={!s.enabled} aria-label={s.enabled?`Pausar busca ${s.name}`:`Retomar busca ${s.name}`} title={s.enabled?'Pausar':'Retomar'}>{s.enabled?<Pause size={16}/>:<Play size={16}/>}</button>
     </div>)}
     {searches.length===0&&<p className="muted text-sm">Nenhuma busca configurada.</p>}
     <p role="status" className="muted text-sm">{runMessage}</p>
    </div>
   </aside>
  </div>
 </div>;
}
