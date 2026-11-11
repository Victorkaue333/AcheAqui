import {NextRequest,NextResponse} from 'next/server';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';
import {dailyTarget,dayKey,queueNote} from '@/lib/pipeline';
// Estado da fila de hoje (docs/spec/features/pipeline-diario.md). `applied` = status != SAVED atualizado hoje (RB-PD-2).
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const now=new Date();const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());const target=dailyTarget(process.env.DAILY_APPLY_TARGET);
 const [profile,applied,queue]=await Promise.all([
  db.profile.findFirst({select:{id:true}}),
  db.application.count({where:{status:{not:'SAVED'},updatedAt:{gte:start}}}),
  db.application.findMany({where:{notes:queueNote(now)},include:{job:true},orderBy:{createdAt:'asc'}})
 ]);
 const jobIds=queue.map(a=>a.jobId);
 const [matches,variants]=await Promise.all([
  profile?db.jobMatch.findMany({where:{profileId:profile.id,jobId:{in:jobIds}},select:{jobId:true,score:true}}):Promise.resolve([]),
  db.resumeVariant.findMany({where:{jobId:{in:jobIds},status:{in:['DRAFT','APPROVED']},...(profile?{profileId:profile.id}:{})},orderBy:{updatedAt:'desc'},select:{id:true,jobId:true}})
 ]);
 const score=new Map(matches.map(m=>[m.jobId,m.score]));const variant=new Map<string,string>();
 for(const v of variants)if(!variant.has(v.jobId))variant.set(v.jobId,v.id); // mais recente primeiro
 const items=queue.map(({job,...application})=>({application,job,score:score.get(job.id)??null,variantId:variant.get(job.id)??null}))
  .sort((a,b)=>(b.score??-1)-(a.score??-1));
 return NextResponse.json({date:dayKey(now),target,planned:queue.length,applied,remaining:Math.max(0,target-applied),items});
}catch(e){return fail(e)}}
