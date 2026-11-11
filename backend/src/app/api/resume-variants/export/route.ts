import {NextRequest,NextResponse} from 'next/server';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {resumeToDocx} from '@/lib/resume-docx';
// Exporta o conteúdo SALVO da variante (ADR-11). Só DOCX por ora; PDF [PRECISA ESCLARECER].
export async function GET(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const id=req.nextUrl.searchParams.get('id');const format=req.nextUrl.searchParams.get('format');
 if(!id)return NextResponse.json({error:'Informe o id'},{status:400});
 if(format!=='docx')return NextResponse.json({error:'Formato não suportado: use format=docx'},{status:400});
 const variant=await db.resumeVariant.findUnique({where:{id},include:{job:{select:{title:true,company:true}}}});
 if(!variant)return NextResponse.json({error:'Currículo por vaga não encontrado'},{status:404});
 // Header só aceita ASCII: remove acentos e o resto vira "-" ("Itaú" -> "Itau").
 const name=`curriculo-${variant.job.company}-${variant.job.title}`.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w.-]+/g,'-').slice(0,100);
 return new NextResponse(new Uint8Array(await resumeToDocx(variant.content)),{headers:{'content-type':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','content-disposition':`attachment; filename="${name}.docx"`,'cache-control':'no-store'}});
}catch(e){return fail(e)}}
