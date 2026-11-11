'use client';
import {useEffect,useState} from 'react';import Link from 'next/link';
import {api} from '@/lib/api';import {SAVED_CHANGED} from '@/components/shell';
import {ExternalLink} from 'lucide-react';
type Item={id:string;status:string;updatedAt:string;job:{id:string;title:string;company:string;url:string;location:string|null}};
// Status: docs/spec/spec-driven-development.md §3.7 (mesmo enum validado em backend/src/app/api/applications/route.ts)
const STATUS:Record<string,string>={SAVED:'Salva',APPLIED:'Candidatura enviada',SCREENING:'Triagem',INTERVIEW:'Entrevista',OFFER:'Proposta',REJECTED:'Não aprovada',WITHDRAWN:'Desistência'};
export default function Candidaturas(){
 const[list,setList]=useState<Item[]|null>(null);const[filter,setFilter]=useState('');const[message,setMessage]=useState('');
 const load=()=>api<Item[]>('applications').then(setList).catch(e=>{setList([]);setMessage(e.message)});
 useEffect(()=>{load()},[]);
 async function change(item:Item,status:string){
  setMessage('');
  try{await api('applications',{method:'PATCH',body:JSON.stringify({id:item.id,status})});await load();window.dispatchEvent(new Event(SAVED_CHANGED))}
  catch(e){setMessage((e as Error).message)}
 }
 // Salvas ficam em /salvas; aqui só o que já virou candidatura.
 const apps=(list??[]).filter(a=>a.status!=='SAVED');
 const shown=filter?apps.filter(a=>a.status===filter):apps;
 return <div className="space-y-6">
  <div className="flex flex-wrap items-end justify-between gap-3">
   <div><h1 className="text-3xl font-bold">Candidaturas</h1><p className="muted mt-1">Acompanhe o andamento das vagas em que você se candidatou.</p></div>
   <label className="text-sm font-medium">Filtrar por status<select className="field mt-2" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos ({apps.length})</option>{Object.entries(STATUS).filter(([k])=>k!=='SAVED').map(([k,v])=><option key={k} value={k}>{v} ({apps.filter(a=>a.status===k).length})</option>)}</select></label>
  </div>
  <p role="status" className="muted text-sm">{message}</p>
  <div className="space-y-3">
   {shown.map(a=><article key={a.id} className="panel p-4 flex flex-wrap items-center gap-4">
    <div className="min-w-0 flex-1"><h2 className="font-bold truncate">{a.job.title}</h2><p className="muted text-sm truncate">{[a.job.company,a.job.location].filter(Boolean).join(' · ')} · atualizada em {new Date(a.updatedAt).toLocaleDateString('pt-BR')}</p></div>
    <span className={['REJECTED','WITHDRAWN'].includes(a.status)?'chip':'badge'}>{STATUS[a.status]??a.status}</span>
    <select className="field !w-auto text-sm" aria-label={`Status de ${a.job.title}`} value={a.status} onChange={e=>change(a,e.target.value)}>{Object.entries(STATUS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
    <a className="btn text-sm inline-flex items-center gap-1" href={a.job.url} target="_blank" rel="noopener noreferrer">Ver vaga <ExternalLink size={14}/></a>
   </article>)}
   {list===null&&<p className="muted">Carregando...</p>}
   {list!==null&&shown.length===0&&<div className="panel p-6 text-center"><p className="font-bold">{filter?'Nenhuma candidatura com este status':'Nenhuma candidatura registrada'}</p><p className="muted text-sm mt-1">Marque uma vaga salva como &quot;Já me candidatei&quot; para acompanhá-la aqui. O envio é sempre feito por você, no site da vaga.</p><Link className="btn-secondary inline-block text-sm mt-4" href="/salvas">Ver vagas salvas</Link></div>}
  </div>
 </div>;
}
