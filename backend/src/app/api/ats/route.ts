import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {analyzeAts} from '@/lib/ats';
// Estimativa ATS sobre o TEXTO (RB-AG-1). Sem variantId: currículo-base do perfil, sem vaga. Com variantId: conteúdo salvo da variante × vaga.
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {variantId}=z.object({variantId:z.string().min(1).optional()}).parse(await req.json().catch(()=>({})));
 if(!variantId){
  const profile=await db.profile.findFirst();
  if(!profile?.resumeText?.trim())return NextResponse.json({error:'Currículo-base não informado no perfil'},{status:404});
  return NextResponse.json({...analyzeAts(profile.resumeText),source:'profile'});
 }
 const variant=await db.resumeVariant.findUnique({where:{id:variantId},include:{job:{select:{title:true,description:true}}}});
 if(!variant)return NextResponse.json({error:'Currículo por vaga não encontrado'},{status:404});
 return NextResponse.json({...analyzeAts(variant.content,`${variant.job.title} ${variant.job.description}`),source:'variant'});
}catch(e){return fail(e)}}
