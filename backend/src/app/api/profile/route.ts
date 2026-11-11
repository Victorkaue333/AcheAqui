import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
import { profileBuilderFields,renderBaseResume } from '@/lib/resume-base';
const schema=z.object({name:z.string().trim().min(1),email:z.union([z.string().email(),z.literal('')]).nullish(),headline:z.string().nullish(),location:z.string().nullish(),bio:z.string().nullish(),skills:z.array(z.string()).default([]),resumeText:z.string().nullish(),...profileBuilderFields});
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{return NextResponse.json(await db.profile.findFirst({orderBy:{createdAt:'asc'}}))}catch(e){return fail(e)}}
export async function PUT(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {renderResume,experiences,education,...input}=schema.parse(await req.json());
 // null/ausente = coluna intacta (RB-MC-3).
 const data={...input,email:input.email||null,resumeText:input.resumeText??undefined,experiences:experiences??undefined,education:education??undefined};
 const current=await db.profile.findFirst({orderBy:{createdAt:'asc'}});
 // Currículo-base estruturado substitui o texto livre só a pedido; usa o corpo e completa com o que já estava salvo.
 if(renderResume)data.resumeText=renderBaseResume({...data,experiences:data.experiences??current?.experiences,education:data.education??current?.education});
 const profile=current?await db.profile.update({where:{id:current.id},data}):await db.profile.create({data});
 return NextResponse.json(profile)}catch(e){return fail(e)}}
