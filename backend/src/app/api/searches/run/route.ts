import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
/** "Executar agora": o worker vê runRequestedAt no próximo ciclo; /api/internal/runs limpa. */
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {id}=z.object({id:z.string().min(1)}).parse(await req.json());
 if(!await db.search.findUnique({where:{id},select:{id:true}}))return NextResponse.json({error:'Busca não encontrada'},{status:404});
 return NextResponse.json(await db.search.update({where:{id},data:{runRequestedAt:new Date()}}));
}catch(e){return fail(e)}}
