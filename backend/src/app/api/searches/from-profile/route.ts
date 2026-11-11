import { NextRequest,NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { guard,fail } from '@/lib/http';
import { suggestSearches } from '@/lib/search-suggest';
/** Cria buscas a partir do currículo (docs/spec/features/busca-pelo-curriculo.md); runRequestedAt faz o worker rodá-las no próximo ciclo. */
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const profile=await db.profile.findFirst({orderBy:{createdAt:'asc'}});
 // RB-BC-6: sem perfil, ou sem headline e sem skills, não há do que derivar uma busca.
 if(!profile||(!profile.headline?.trim()&&!profile.skills.length))return NextResponse.json({error:'Cadastre seu currículo primeiro'},{status:409});
 const existing=await db.search.findMany({select:{name:true,query:true}});
 const fresh=suggestSearches(profile,existing);const names=new Set(fresh.map(s=>s.name));
 const skipped=suggestSearches(profile,[]).map(s=>s.name).filter(n=>!names.has(n));
 const now=new Date();
 const created=fresh.length?await db.$transaction(fresh.map(s=>db.search.create({data:{...s,intervalHours:24,enabled:true,runRequestedAt:now}}))):[];
 return NextResponse.json({created,skipped},{status:created.length?201:200});
}catch(e){return fail(e)}}
