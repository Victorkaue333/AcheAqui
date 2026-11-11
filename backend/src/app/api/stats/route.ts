import { NextRequest,NextResponse } from 'next/server';
import { db } from '@/lib/db';import {guard,fail} from '@/lib/http';
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const [jobs,searches,activeSearches,applications,matches,lastRun]=await Promise.all([
  db.job.count(),db.search.count(),db.search.count({where:{enabled:true}}),db.application.count(),db.jobMatch.count(),
  db.searchRun.findFirst({orderBy:{startedAt:'desc'},select:{status:true,startedAt:true,finishedAt:true,error:true}})
 ]);
 return NextResponse.json({jobs,searches,activeSearches,applications,matches,lastRun});
}catch(e){return fail(e)}}
