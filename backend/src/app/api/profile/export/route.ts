import {NextRequest,NextResponse} from 'next/server';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {renderBaseResume} from '@/lib/resume-base';
// Currículo-base renderizado do perfil SALVO (RB-MC-6). Só .txt; DOCX é por variante (resume-variants/export).
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 if(req.nextUrl.searchParams.get('format')!=='txt')return NextResponse.json({error:'Formato não suportado: use format=txt'},{status:400});
 const profile=await db.profile.findFirst({orderBy:{createdAt:'asc'}});
 if(!profile)return NextResponse.json({error:'Cadastre seu perfil primeiro'},{status:404});
 return new NextResponse(renderBaseResume(profile),{headers:{'content-type':'text/plain; charset=utf-8','content-disposition':'attachment; filename="curriculo-base.txt"','cache-control':'no-store'}});
}catch(e){return fail(e)}}
