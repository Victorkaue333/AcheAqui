import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { guard } from '@/lib/http';
// SSE (ADR-13): um loop de 3 s por conexão; emite só quando algo mudou.
export const dynamic='force-dynamic';
export const runtime='nodejs';
type Snapshot={total:number;latest:string|null;run:string|null;apps:number};
export async function GET(req:NextRequest){
 const denied=guard(req);if(denied)return denied;
 const enc=new TextEncoder();
 let closed=false;let busy=false;let prev:Snapshot|null=null;
 let tick:ReturnType<typeof setInterval>|undefined;let ping:ReturnType<typeof setInterval>|undefined;
 let stop=()=>{};
 const stream=new ReadableStream<Uint8Array>({
  start(controller){
   const send=(event:string,data:unknown)=>{if(!closed)try{controller.enqueue(enc.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))}catch{stop()}};
   stop=()=>{if(closed)return;closed=true;clearInterval(tick);clearInterval(ping);try{controller.close()}catch{}};
   const poll=async()=>{
    if(busy||closed)return;busy=true;
    try{
     const [total,latestJob,lastRun,apps]=await Promise.all([
      db.job.count(),
      db.job.findFirst({orderBy:{createdAt:'desc'},select:{createdAt:true}}),
      db.searchRun.findFirst({orderBy:{startedAt:'desc'},select:{status:true,source:true,startedAt:true}}),
      db.application.count(),
     ]);
     // Comparação por string: Date nunca é igual a outro Date.
     const next:Snapshot={total,latest:latestJob?.createdAt.toISOString()??null,run:lastRun?`${lastRun.startedAt.toISOString()}|${lastRun.status}`:null,apps};
     const before=prev;
     if(!before){prev=next;return} // primeiro ciclo = linha de base silenciosa (o cliente já carregou os dados)
     if(next.total!==before.total||next.latest!==before.latest){
      const where=before.latest?{createdAt:{gt:new Date(before.latest)}}:{};
      const [newSince,fresh]=await Promise.all([db.job.count({where}),db.job.findMany({where,orderBy:{createdAt:'desc'},select:{id:true},take:20})]);
      send('jobs',{total,newSince,latestIds:fresh.map(j=>j.id)});
     }
     if(lastRun&&next.run!==before.run)send('run',{status:lastRun.status,source:lastRun.source,startedAt:lastRun.startedAt.toISOString()});
     if(next.apps!==before.apps)send('applications',{total:apps});
     prev=next; // só avança depois de emitir: falha nas consultas acima reenvia no próximo ciclo
    }catch(e){console.error('Falha no stream de eventos',e instanceof Error?e.message:'unknown')}
    finally{busy=false}
   };
   controller.enqueue(enc.encode('retry: 5000\n\n'));
   void poll();
   tick=setInterval(()=>void poll(),3000);
   ping=setInterval(()=>send('ping',{}),25000);
   req.signal.addEventListener('abort',()=>stop());
  },
  cancel(){stop()},
 });
 // no-transform: impede que a compressão do Next segure os eventos em buffer.
 return new Response(stream,{headers:{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no'}});
}
