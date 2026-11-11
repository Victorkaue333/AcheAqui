'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {api} from '@/lib/api';
import {BriefcaseBusiness,Target,Search,Send,ExternalLink,ArrowRight,Plus,SlidersHorizontal} from 'lucide-react';

type Stats={jobs:number;searches:number;activeSearches:number;applications:number;matches:number;lastRun:{status:string;startedAt:string;finishedAt:string|null;error:string|null}|null};
type Job={id:string;title:string;company:string;url:string;location:string|null;modality:string|null};
type Match={id:string;score:number;job:Job};
type SearchItem={id:string;name:string;query:string;modality:string;intervalHours:number;enabled:boolean};
const MODALITY:Record<string,string>={REMOTE:'Remoto',HYBRID:'Híbrido',ONSITE:'Presencial'};
const when=(iso:string)=>new Date(iso).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});

export default function Dashboard(){
 const[stats,setStats]=useState<Stats|null>(null);
 const[matches,setMatches]=useState<Match[]>([]);
 const[needsProfile,setNeedsProfile]=useState(false);
 const[recent,setRecent]=useState<Job[]>([]);
 const[searches,setSearches]=useState<SearchItem[]>([]);
 const[error,setError]=useState('');
 const[form,setForm]=useState({query:'',modality:'REMOTE',location:'Brasil'});
 const[message,setMessage]=useState('');
 const[busy,setBusy]=useState(false);
 const loadSearches=()=>api<SearchItem[]>('searches').then(setSearches).catch(e=>setError(e.message));
 useEffect(()=>{
  // Each block loads on its own so one failure does not blank the page.
  api<Stats>('stats').then(setStats).catch(e=>setError(e.message));
  api<Match[]>('matches').then(setMatches).catch(e=>{if(/perfil/i.test(e.message))setNeedsProfile(true);else setError(e.message)});
  api<{items:Job[]}>('jobs?page=1').then(r=>setRecent(r.items.slice(0,5))).catch(e=>setError(e.message));
  loadSearches();
 },[]);
 async function createSearch(e:React.FormEvent){
  e.preventDefault();setBusy(true);setMessage('');
  try{await api('searches',{method:'POST',body:JSON.stringify({name:form.query,...form})});setForm(f=>({...f,query:''}));setMessage('Busca criada. A coleta é feita pelo worker opcional.');loadSearches()}
  catch(err){setMessage((err as Error).message)}finally{setBusy(false)}
 }
 const metrics=[
  {name:'Vagas encontradas',value:stats?.jobs,icon:BriefcaseBusiness},
  {name:'Compatíveis',value:stats?.matches,icon:Target},
  {name:'Buscas ativas',value:stats&&`${stats.activeSearches}/${stats.searches}`,icon:Search},
  {name:'Candidaturas',value:stats?.applications,icon:Send},
 ];
 const recommended=matches.length>0;
 const rows=recommended?matches.map(m=>({...m.job,score:m.score as number|null})):recent.map(j=>({...j,score:null as number|null}));
 const run=stats?.lastRun;
 return <div className="space-y-7">
  <header className="flex flex-wrap items-end justify-between gap-3">
   <div><h1 className="text-3xl font-bold">Dashboard</h1><p className="muted mt-1">Visão geral das suas oportunidades</p></div>
   <p className="muted text-sm">{run?`Última coleta: ${when(run.startedAt)} · ${run.status}${run.error?` · ${run.error}`:''}`:'Nenhuma coleta executada ainda'}</p>
  </header>
  {error&&<p role="alert" className="text-red-500">{error}. Verifique o backend e o banco de dados.</p>}
  <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
   {metrics.map(m=><div key={m.name} className="panel p-5"><span className="metric-icon"><m.icon size={22}/></span><p className="text-3xl font-bold mt-4">{m.value??'—'}</p><p className="muted text-sm mt-1">{m.name}</p></div>)}
  </div>
  <div className="grid xl:grid-cols-[1fr_360px] gap-5 items-start">
   <section className="panel p-6 space-y-4">
    <div className="flex items-start justify-between gap-3">
     <div><h2 className="font-bold text-xl">{recommended?'Vagas recomendadas para você':'Vagas recentes'}</h2><p className="muted text-sm">{recommended?'Com base no seu perfil, buscas e preferências.':'Últimas vagas cadastradas. A compatibilidade aparece depois de calcular o match com o seu perfil.'}</p></div>
     <Link className="text-sm font-bold inline-flex items-center gap-1 shrink-0" href="/vagas">Ver todas <ArrowRight size={16}/></Link>
    </div>
    {needsProfile&&<div className="rounded-xl p-4 text-sm" style={{background:'var(--brand-soft)'}}>Cadastre seu perfil para receber recomendações. <Link className="font-bold text-accent" href="/perfil">Completar perfil</Link></div>}
    <div className="space-y-3">
     {rows.map(j=><article key={j.id} className="job-row">
      <span className="metric-icon"><BriefcaseBusiness size={20}/></span>
      <div className="min-w-0 flex-1">
       <h3 className="font-bold truncate">{j.title}</h3>
       <p className="muted text-sm truncate">{[j.company,j.location,j.modality&&(MODALITY[j.modality]??j.modality)].filter((v,i,a)=>v&&a.findIndex(x=>x?.toLowerCase()===v.toLowerCase())===i).join(' · ')}</p>
       {j.score!==null&&<span className="badge mt-2">{j.score}% Match</span>}
      </div>
      <a className="btn text-sm inline-flex items-center gap-1 shrink-0" href={j.url} target="_blank" rel="noopener noreferrer">Ver vaga <ExternalLink size={14}/></a>
     </article>)}
     {!recommended&&recent.length===0&&<div className="rounded-xl p-6 text-center" style={{background:'var(--subtle)'}}><p className="font-bold">Nenhuma vaga ainda</p><p className="muted text-sm mt-1">Cadastre uma vaga ou crie uma busca para o worker coletar.</p><div className="flex justify-center gap-3 mt-4"><Link className="btn text-sm" href="/vagas">Adicionar vaga</Link><Link className="btn-secondary text-sm inline-flex items-center gap-2" href="/buscas"><Plus size={14}/> Criar busca</Link></div></div>}
    </div>
   </section>
   <aside className="space-y-5">
    <form onSubmit={createSearch} className="panel p-6 space-y-4">
     <div className="flex items-center gap-3"><span className="metric-icon"><Search size={20}/></span><div><h2 className="font-bold text-lg">Buscar vagas</h2><p className="muted text-sm">Cria uma busca para a coleta.</p></div></div>
     <label className="block text-sm font-medium">Cargo ou palavra-chave<input required className="field mt-2" placeholder="Ex.: Desenvolvedor, Python, Remoto..." value={form.query} onChange={e=>setForm(f=>({...f,query:e.target.value}))}/></label>
     <label className="block text-sm font-medium">Modalidade<select className="field mt-2" value={form.modality} onChange={e=>setForm(f=>({...f,modality:e.target.value}))}>{Object.entries(MODALITY).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
     <label className="block text-sm font-medium">Localização<input className="field mt-2" value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))}/></label>
     <button className="btn w-full inline-flex items-center justify-center gap-2" disabled={busy}><Search size={16}/>{busy?'Salvando...':'Buscar vagas'}</button>
     <p role="status" className="muted text-sm">{message}</p>
    </form>
    <div className="panel p-6 space-y-3">
     <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="metric-icon"><SlidersHorizontal size={20}/></span><div><h2 className="font-bold text-lg">Minhas buscas</h2><p className="muted text-sm">Gerencie suas buscas ativas.</p></div></div><Link className="btn-secondary text-sm inline-flex items-center gap-1 shrink-0" href="/buscas"><Plus size={14}/> Nova</Link></div>
     {searches.slice(0,4).map(s=><div key={s.id} className="flex items-center justify-between gap-3 py-2 border-t" style={{borderColor:'var(--line)'}}><div className="min-w-0"><p className="font-bold truncate">{s.name}</p><p className="muted text-sm truncate">{s.query} · {MODALITY[s.modality]??s.modality} · A cada {s.intervalHours}h</p></div><span className={s.enabled?'badge':'chip'}>{s.enabled?'Ativa':'Pausada'}</span></div>)}
     {searches.length===0&&<p className="muted text-sm">Nenhuma busca configurada.</p>}
    </div>
   </aside>
  </div>
 </div>;
}
