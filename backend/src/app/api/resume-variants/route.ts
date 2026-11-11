import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {match} from '@/lib/matching';
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.resumeVariant.findMany({orderBy:{createdAt:'desc'},take:100,include:{job:{select:{title:true,company:true}}}}))}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {jobId}=z.object({jobId:z.string().min(1)}).parse(await req.json());const [profile,job]=await Promise.all([db.profile.findFirst(),db.job.findUnique({where:{id:jobId}})]);
 if(!profile||!job)return NextResponse.json({error:'Perfil ou vaga não encontrado'},{status:404});
 const existing=await db.resumeVariant.findFirst({where:{jobId,profileId:profile.id,status:'DRAFT'}});
 if(existing)return NextResponse.json({variant:existing,warning:'Rascunho existente reaproveitado.'});
 const result=match(profile,job);
 const relevant=profile.skills.filter(s=>result.matched.some(m=>m.toLowerCase()===s.toLowerCase()));
 const remaining=profile.skills.filter(s=>!relevant.includes(s));
 const content=[profile.name,profile.headline,profile.location,profile.email,'','COMPETÊNCIAS',...[...relevant,...remaining].map(s=>`• ${s}`),'','CURRÍCULO ORIGINAL',profile.resumeText||'Currículo-base não informado.'].filter(x=>x!==null&&x!==undefined).join('\n');
 const variant=await db.resumeVariant.create({data:{jobId,profileId:profile.id,content,status:'DRAFT'}});
 return NextResponse.json({variant,warning:'Rascunho determinístico. Revise antes de enviar. Nenhuma experiência foi adicionada.'},{status:201});
}catch(e){return fail(e)}}
export async function PATCH(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const data=z.object({id:z.string(),content:z.string().min(1),status:z.enum(['DRAFT','APPROVED'])}).parse(await req.json());return NextResponse.json(await db.resumeVariant.update({where:{id:data.id},data:{content:data.content,status:data.status}}))}catch(e){return fail(e)}}
