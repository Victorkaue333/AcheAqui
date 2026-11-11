'use client';
import {useEffect,useState} from 'react';import Link from 'next/link';
import {api} from '@/lib/api';import {SAVED_CHANGED} from '@/components/shell';
import {Bookmark,ExternalLink,Send,Trash2} from 'lucide-react';
type Saved={id:string;status:string;createdAt:string;job:{id:string;title:string;company:string;url:string;location:string|null}};
export default function Salvas(){
 const[list,setList]=useState<Saved[]|null>(null);const[message,setMessage]=useState('');
 const load=()=>api<Saved[]>('applications?status=SAVED').then(setList).catch(e=>{setList([]);setMessage(e.message)});
 useEffect(()=>{load()},[]);
 async function act(item:Saved,action:'remove'|'apply'){
  setMessage('');
  try{
   if(action==='remove')await api(`applications?id=${encodeURIComponent(item.id)}`,{method:'DELETE'});
   else await api('applications',{method:'PATCH',body:JSON.stringify({id:item.id,status:'APPLIED'})});
   await load();window.dispatchEvent(new Event(SAVED_CHANGED));
  }catch(e){setMessage((e as Error).message)}
 }
 return <div className="space-y-6">
  <div><h1 className="text-3xl font-bold">Vagas salvas</h1><p className="muted mt-1">Vagas que você marcou para analisar depois.</p></div>
  <p role="status" className="muted text-sm">{message}</p>
  <div className="stagger space-y-3">
   {list?.map(s=><article key={s.id} className="panel p-4 flex flex-wrap items-center gap-4">
    <span className="metric-icon"><Bookmark size={20}/></span>
    <div className="min-w-0 flex-1"><h2 className="font-bold truncate">{s.job.title}</h2><p className="muted text-sm truncate">{[s.job.company,s.job.location].filter(Boolean).join(' · ')} · salva em {new Date(s.createdAt).toLocaleDateString('pt-BR')}</p></div>
    <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>act(s,'apply')} aria-label={`Marcar ${s.job.title} como candidatura enviada`}><Send size={14}/> Já me candidatei</button>
    <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>act(s,'remove')} aria-label={`Remover ${s.job.title} das vagas salvas`}><Trash2 size={14}/> Remover</button>
    <a className="btn text-sm inline-flex items-center gap-1" href={s.job.url} target="_blank" rel="noopener noreferrer">Ver vaga <ExternalLink size={14}/></a>
   </article>)}
   {list===null&&[0,1,2].map(i=><div key={i} className="panel p-4 flex items-center gap-4" aria-hidden="true"><div className="skeleton h-10 w-10"/><div className="flex-1 space-y-2"><div className="skeleton h-4 w-1/2"/><div className="skeleton h-3 w-1/3"/></div></div>)}
   {list?.length===0&&<div className="panel p-6 text-center"><p className="font-bold">Nenhuma vaga salva</p><p className="muted text-sm mt-1">Use o ícone de marcador nas vagas recomendadas do dashboard para salvar.</p><Link className="btn inline-block text-sm mt-4" href="/dashboard">Ir para o dashboard</Link></div>}
  </div>
 </div>;
}
