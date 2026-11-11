import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {match,MIN_SCORE} from '@/lib/matching';
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const profile=await db.profile.findFirst();if(!profile)return NextResponse.json({error:'Cadastre um perfil primeiro'},{status:409});return NextResponse.json(await db.jobMatch.findMany({where:{profileId:profile.id,score:{gte:MIN_SCORE}},include:{job:true},orderBy:{score:'desc'},take:100}))}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {jobId}=z.object({jobId:z.string().min(1)}).parse(await req.json());const [profile,job]=await Promise.all([db.profile.findFirst(),db.job.findUnique({where:{id:jobId}})]);
 if(!profile||!job)return NextResponse.json({error:'Perfil ou vaga não encontrado'},{status:404});
 const result=match(profile,job);
 const record=await db.jobMatch.upsert({where:{jobId_profileId:{jobId,profileId:profile.id}},create:{jobId,profileId:profile.id,score:result.score,explanation:result,algorithm:result.algorithm},update:{score:result.score,explanation:result,algorithm:result.algorithm}});
 return NextResponse.json(record);
}catch(e){return fail(e)}}
