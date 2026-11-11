'use client';
import {useEffect,useState} from 'react';import Link from 'next/link';
import {api} from '@/lib/api';import {SAVED_CHANGED} from '@/components/shell';
import {ExternalLink} from 'lucide-react';
type Job={id:string;title:string;company:string;url:string;location:string|null};
type Item={id:string;status:string;updatedAt:string;job:Job};
// Contrato de GET /api/pipeline/today (docs/spec/features/pipeline-diario.md)
type Today={date:string;target:number;planned:number;applied:number;remaining:number;items:{application:{id:string;status:string};job:Job;score:number|null;variantId:string|null}[]};
// Status: docs/spec/spec-driven-development.md §3.7 (mesmo enum validado em backend/src/app/api/applications/route.ts)
const STATUS:Record<string,string>={SAVED:'Salva',APPLIED:'Candidatura enviada',SCREENING:'Triagem',INTERVIEW:'Entrevista',OFFER:'Proposta',REJECTED:'Não aprovada',WITHDRAWN:'Desistência'};
export default function Candidaturas(){
 const[list,setList]=useState<Item[]|null>(null);const[filter,setFilter]=useState('');const[message,setMessage]=useState('');
 const[today,setToday]=useState<Today|null>(null);const[busy,setBusy]=useState('');const[letters,setLetters]=useState<Record<string,{proposal:string;model:string}>>({});
 const load=()=>api<Item[]>('applications').then(setList).catch(e=>{setList([]);setMessage(e.message)});
 const loadToday=()=>api<Today>('pipeline/today').then(setToday).catch(e=>setMessage(e.message));
 useEffect(()=>{load();loadToday()},[]);
 // Executa uma ação de um item por vez; erros (inclusive 503 da IA desligada) viram mensagem.
 async function run(key:string,fn:()=>Promise<unknown>){setMessage('');setBusy(key);try{await fn()}catch(e){setMessage((e as Error).message)}finally{setBusy('')}}
 // Status só muda por clique do usuário (RB-PD-1, guardrail 2).
 const change=(id:string,status:string)=>run(id,async()=>{await api('applications',{method:'PATCH',body:JSON.stringify({id,status})});await Promise.all([load(),loadToday()]);window.dispatchEvent(new Event(SAVED_CHANGED))});
 const plan=()=>run('plan',async()=>{const r=await api<{planned:number;skipped:number}>('pipeline/plan',{method:'POST',body:'{}'});await loadToday();window.dispatchEvent(new Event(SAVED_CHANGED));
  setMessage(r.planned?`${r.planned} vaga(s) adicionada(s) à fila.${r.skipped?` ${r.skipped} compatível(is) ficaram para depois (meta do dia).`:''}`:'Nenhuma vaga nova para a fila: meta atingida ou sem vagas compatíveis ainda não tratadas.')});
 const prepare=async(jobId:string)=>{const r=await api<{variant:{id:string}}>('resume-variants',{method:'POST',body:JSON.stringify({jobId})});await loadToday();return r.variant.id};
 const letter=(appId:string,jobId:string,variantId:string|null)=>run(appId,async()=>{const id=variantId??await prepare(jobId);
  const r=await api<{proposal:string;model:string}>('resume-variants/ai',{method:'POST',body:JSON.stringify({id,kind:'cover'})});setLetters(l=>({...l,[appId]:r}))});
 // Salvas ficam em /salvas; aqui só o que já virou candidatura.
 const apps=(list??[]).filter(a=>a.status!=='SAVED');
 const shown=filter?apps.filter(a=>a.status===filter):apps;
 return <div className="space-y-6">
  <div className="flex flex-wrap items-end justify-between gap-3">
   <div><h1 className="text-3xl font-bold">Candidaturas</h1><p className="muted mt-1">Acompanhe o andamento das vagas em que você se candidatou.</p></div>
   <label className="text-sm font-medium">Filtrar por status<select className="field mt-2" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos ({apps.length})</option>{Object.entries(STATUS).filter(([k])=>k!=='SAVED').map(([k,v])=><option key={k} value={k}>{v} ({apps.filter(a=>a.status===k).length})</option>)}</select></label>
  </div>
  <p role="status" className="muted text-sm">{message}</p>
  <section className="panel p-4 space-y-4" aria-labelledby="fila-hoje">
   <div className="flex flex-wrap items-center justify-between gap-3">
    <div><h2 id="fila-hoje" className="text-xl font-bold">Fila de hoje</h2><p className="muted text-sm">As vagas mais compatíveis ainda não tratadas. Você abre cada vaga, se candidata no site e marca aqui; nada é enviado automaticamente.</p></div>
    <button className="btn text-sm" onClick={plan} disabled={busy!==''}>{busy==='plan'?'Montando...':'Montar fila de hoje'}</button>
   </div>
   {today&&<div>
    <p className="text-sm font-medium">{today.applied} de {today.target} candidaturas hoje · {today.remaining} restantes · {today.planned} na fila</p>
    <div className="mt-2 h-2 rounded-full overflow-hidden" style={{background:'var(--subtle)'}} role="progressbar" aria-label="Meta diária de candidaturas" aria-valuemin={0} aria-valuemax={today.target} aria-valuenow={Math.min(today.applied,today.target)}><div className="h-full" style={{width:`${Math.min(100,today.applied/today.target*100)}%`,background:'#ff783d'}}/></div>
   </div>}
   {today?.items.map(({application:app,job,score,variantId})=><article key={app.id} className="border-t pt-3 space-y-2" style={{borderColor:'var(--line)'}}>
    <div className="flex flex-wrap items-center gap-3">
     <div className="min-w-0 flex-1"><h3 className="font-bold truncate">{job.title}</h3><p className="muted text-sm truncate">{[job.company,job.location].filter(Boolean).join(' · ')}</p></div>
     {score!==null&&<span className="chip" title="Compatibilidade com o perfil">{score}%</span>}
     {app.status!=='SAVED'&&<span className="badge">{STATUS[app.status]??app.status}</span>}
    </div>
    <div className="flex flex-wrap items-center gap-2">
     <a className="btn-secondary text-sm inline-flex items-center gap-1" href={job.url} target="_blank" rel="noopener noreferrer">Abrir vaga <ExternalLink size={14}/></a>
     {variantId?<Link className="btn-secondary text-sm" href="/curriculos">Ver currículo</Link>
      :<button className="btn-secondary text-sm" disabled={busy!==''} onClick={()=>run(app.id,()=>prepare(job.id))}>Preparar currículo</button>}
     <button className="btn-secondary text-sm" disabled={busy!==''} onClick={()=>letter(app.id,job.id,variantId)}>Gerar carta</button>
     {app.status==='SAVED'&&<button className="btn text-sm" disabled={busy!==''} onClick={()=>change(app.id,'APPLIED')}>Candidatei-me</button>}
     <select className="field !w-auto text-sm" aria-label={`Status de ${job.title}`} value={app.status} disabled={busy!==''} onChange={e=>change(app.id,e.target.value)}>{Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
     {busy===app.id&&<span className="muted text-sm">Processando...</span>}
    </div>
    {letters[app.id]&&<div><p className="muted text-xs">Proposta de carta ({letters[app.id].model}). Revise antes de usar; não é salva nem enviada.</p><textarea className="field mt-1 text-sm" rows={8} readOnly value={letters[app.id].proposal} aria-label={`Carta proposta para ${job.title}`}/></div>}
   </article>)}
   {today&&today.items.length===0&&<p className="muted text-sm">Fila vazia. Clique em &quot;Montar fila de hoje&quot; para selecionar até {today.remaining} vaga(s) compatível(is).</p>}
  </section>
  <div className="space-y-3">
   {shown.map(a=><article key={a.id} className="panel p-4 flex flex-wrap items-center gap-4">
    <div className="min-w-0 flex-1"><h2 className="font-bold truncate">{a.job.title}</h2><p className="muted text-sm truncate">{[a.job.company,a.job.location].filter(Boolean).join(' · ')} · atualizada em {new Date(a.updatedAt).toLocaleDateString('pt-BR')}</p></div>
    <span className={['REJECTED','WITHDRAWN'].includes(a.status)?'chip':'badge'}>{STATUS[a.status]??a.status}</span>
    <select className="field !w-auto text-sm" aria-label={`Status de ${a.job.title}`} value={a.status} onChange={e=>change(a.id,e.target.value)}>{Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
    <a className="btn text-sm inline-flex items-center gap-1" href={a.job.url} target="_blank" rel="noopener noreferrer">Ver vaga <ExternalLink size={14}/></a>
   </article>)}
   {list===null&&<p className="muted">Carregando...</p>}
   {list!==null&&shown.length===0&&<div className="panel p-6 text-center"><p className="font-bold">{filter?'Nenhuma candidatura com este status':'Nenhuma candidatura registrada'}</p><p className="muted text-sm mt-1">Marque uma vaga salva como &quot;Já me candidatei&quot; para acompanhá-la aqui. O envio é sempre feito por você, no site da vaga.</p><Link className="btn-secondary inline-block text-sm mt-4" href="/salvas">Ver vagas salvas</Link></div>}
  </div>
 </div>;
}
