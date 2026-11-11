import { NextRequest,NextResponse } from 'next/server';
import { db } from '@/lib/db';import {guard,fail} from '@/lib/http';import {MIN_SCORE} from '@/lib/matching';
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const since=new Date(Date.now()-7*24*60*60*1000);
 const [jobs,searches,activeSearches,applications,matches,lastRun,saved,inProgress,jobsLast7Days,matchesLast7Days]=await Promise.all([
  db.job.count(),db.search.count(),db.search.count({where:{enabled:true}}),db.application.count(),db.jobMatch.count({where:{score:{gte:MIN_SCORE}}}),
  db.searchRun.findFirst({orderBy:{startedAt:'desc'},select:{status:true,startedAt:true,finishedAt:true,error:true}}),
  db.application.count({where:{status:'SAVED'}}),db.application.count({where:{status:{notIn:['SAVED','REJECTED','WITHDRAWN']}}}),
  db.job.count({where:{createdAt:{gte:since}}}),db.jobMatch.count({where:{score:{gte:MIN_SCORE},createdAt:{gte:since}}})
 ]);
 return NextResponse.json({jobs,searches,activeSearches,applications,matches,lastRun,saved,inProgress,jobsLast7Days,matchesLast7Days});
}catch(e){return fail(e)}}
