import {NextRequest,NextResponse} from 'next/server';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {match,MIN_SCORE} from '@/lib/matching';
// Recalcula o match de todas as vagas com as skills confirmadas do perfil.
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const profile=await db.profile.findFirst();if(!profile)return NextResponse.json({error:'Cadastre um perfil primeiro'},{status:409});
 const jobs=await db.job.findMany({select:{id:true,title:true,description:true},orderBy:{createdAt:'desc'},take:500});
 let compatible=0;
 for(const job of jobs){
  const result=match(profile,job);if(result.score>=MIN_SCORE)compatible++;
  await db.jobMatch.upsert({where:{jobId_profileId:{jobId:job.id,profileId:profile.id}},create:{jobId:job.id,profileId:profile.id,score:result.score,explanation:result,algorithm:result.algorithm},update:{score:result.score,explanation:result,algorithm:result.algorithm}});
 }
 return NextResponse.json({evaluated:jobs.length,compatible});
}catch(e){return fail(e)}}
