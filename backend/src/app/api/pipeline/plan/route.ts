import {NextRequest,NextResponse} from 'next/server';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {MIN_SCORE} from '@/lib/matching';
import {selectForPlan,dailyTarget,dayKey,queueNote} from '@/lib/pipeline';
// Monta a fila de hoje (docs/spec/features/pipeline-diario.md). Só cria Application SAVED; nada é enviado (RB-PD-1, ADR-12).
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const profile=await db.profile.findFirst();if(!profile)return NextResponse.json({error:'Cadastre um perfil primeiro'},{status:409});
 const now=new Date();const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());const note=queueNote(now);const target=dailyTarget(process.env.DAILY_APPLY_TARGET);
 const [appliedToday,queuedToday,matches]=await Promise.all([
  db.application.count({where:{status:{not:'SAVED'},updatedAt:{gte:start}}}),
  db.application.count({where:{status:'SAVED',notes:note}}),
  db.jobMatch.findMany({where:{profileId:profile.id,score:{gte:MIN_SCORE},job:{ignored:false,duplicateOfId:null,applications:{none:{}}}},
   select:{score:true,job:{select:{id:true,ignored:true,duplicateOfId:true,publishedAt:true,createdAt:true,_count:{select:{applications:true}}}}}})
 ]);
 const candidates=matches.map(m=>({jobId:m.job.id,score:m.score,ignored:m.job.ignored,duplicateOfId:m.job.duplicateOfId,hasApplication:m.job._count.applications>0,date:m.job.publishedAt??m.job.createdAt}));
 const selected=selectForPlan(candidates,{target,appliedToday,queuedToday,minScore:MIN_SCORE});
 // shortcut: sem unique em Application.jobId, dois "plan" simultâneos podem duplicar uma vaga; criar índice único se houver uso concorrente.
 await db.$transaction(selected.map(c=>db.application.create({data:{jobId:c.jobId,status:'SAVED',notes:note}})));
 return NextResponse.json({planned:selected.length,skipped:candidates.length-selected.length,date:dayKey(now),target},{status:201});
}catch(e){return fail(e)}}
