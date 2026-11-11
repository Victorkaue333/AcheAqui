import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
const schema=z.object({title:z.string().trim().min(1),company:z.string().trim().min(1),description:z.string().trim().min(1),url:z.string().url(),location:z.string().optional(),modality:z.string().optional(),salary:z.string().optional()});
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const params=new URL(req.url).searchParams;const query=params.get('q')?.slice(0,120);const page=Math.max(1,Number(params.get('page'))||1);const take=20;const where=query?{OR:[{title:{contains:query,mode:'insensitive' as const}},{company:{contains:query,mode:'insensitive' as const}}]}:{};const [items,total]=await Promise.all([db.job.findMany({where,orderBy:{createdAt:'desc'},skip:(page-1)*take,take}),db.job.count({where})]);return NextResponse.json({items,total,page,pageSize:take})}catch(e){return fail(e)}}
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{const data=schema.parse(await req.json());const job=await db.job.upsert({where:{url:data.url},create:data,update:data});return NextResponse.json(job,{status:201})}catch(e){return fail(e)}}
