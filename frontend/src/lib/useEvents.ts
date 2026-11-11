'use client';
import {useEffect,useRef} from 'react';
// Contrato: docs/spec/features/tempo-real.md (GET /api/events, SSE).
export type JobsEvent={total:number;newSince:number;latestIds:string[]};
export type RunEvent={status:string;source:string|null;startedAt:string};
export type ApplicationsEvent={total:number};
export type EventHandlers={jobs?:(e:JobsEvent)=>void;run?:(e:RunEvent)=>void;applications?:(e:ApplicationsEvent)=>void;/** reconectou depois de cair: eventos podem ter sido perdidos, recarregue */reconnect?:()=>void};
type Sub={current:EventHandlers};
const NAMES=['jobs','run','applications'] as const;
// Uma única conexão por aba, compartilhada por todos os componentes (cada conexão = um loop no banco).
const subs=new Set<Sub>();
let es:EventSource|null=null;let timer:ReturnType<typeof setTimeout>|undefined;let delay=1000;let dropped=false;let watching=false;
// Aba oculta fecha o stream (limite de 6 conexões HTTP/1.1 por domínio e um loop no banco a menos); ao voltar, reconecta e recarrega.
function onVisibility(){
 if(document.hidden){clearTimeout(timer);timer=undefined;if(es){es.close();es=null;dropped=true}}
 else if(subs.size&&!es&&!timer)connect();
}
function connect(){
 es=new EventSource('/api/events');
 es.onopen=()=>{delay=1000;if(dropped){dropped=false;subs.forEach(s=>s.current.reconnect?.())}};
 for(const name of NAMES)es.addEventListener(name,ev=>{
  let data:unknown;try{data=JSON.parse((ev as MessageEvent<string>).data)}catch{return}
  subs.forEach(s=>(s.current[name] as ((d:unknown)=>void)|undefined)?.(data));
 });
 es.onerror=()=>{
  dropped=true;
  // Em resposta não-200 o EventSource desiste (CLOSED); reabrimos com backoff.
  if(es?.readyState===EventSource.CLOSED){es.close();es=null;timer=setTimeout(()=>{timer=undefined;if(subs.size&&!document.hidden)connect()},delay);delay=Math.min(delay*2,30000)}
 };
}
export function useEvents(handlers:EventHandlers){
 const ref=useRef(handlers);
 useEffect(()=>{ref.current=handlers});
 useEffect(()=>{
  const sub=ref as Sub;subs.add(sub);
  if(!watching){watching=true;document.addEventListener('visibilitychange',onVisibility);window.addEventListener('pagehide',()=>{es?.close();es=null;dropped=true})}
  if(!es&&!timer&&!document.hidden)connect();
  return()=>{subs.delete(sub);if(!subs.size){clearTimeout(timer);timer=undefined;es?.close();es=null;dropped=false;delay=1000}};
 },[]);
}
