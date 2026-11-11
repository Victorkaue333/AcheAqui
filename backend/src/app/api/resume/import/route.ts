import {NextRequest,NextResponse} from 'next/server';
import {guard,fail} from '@/lib/http';
import {detectSkills} from '@/lib/matching';
const MAX=Number(process.env.RESUME_MAX_BYTES)||5*1024*1024;
const MAX_CHARS=200_000;
class Unsupported extends Error{}
async function toText(file:File):Promise<string>{
 const buf=Buffer.from(await file.arrayBuffer());
 if(buf.subarray(0,5).toString('latin1')==='%PDF-'){const {extractText}=await import('unpdf');const {text}=await extractText(new Uint8Array(buf),{mergePages:true});return text}
 if(buf[0]===0x50&&buf[1]===0x4b){const mammoth=await import('mammoth');return (await mammoth.extractRawText({buffer:buf})).value}
 if(file.type.startsWith('text/')||/\.txt$/i.test(file.name))return buf.toString('utf8');
 throw new Unsupported();
}
// Devolve texto + termos detectados sem persistir nada: o usuário revisa e confirma antes de salvar (CON-04).
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const form=await req.formData();const file=form.get('file');const pasted=form.get('text');
 let text:string;
 if(file instanceof File&&file.size>0){
  if(file.size>MAX)return NextResponse.json({error:`Arquivo acima do limite de ${Math.round(MAX/1048576)} MB`},{status:413});
  try{text=await toText(file)}
  catch(e){if(e instanceof Unsupported)return NextResponse.json({error:'Formato não suportado: envie PDF, DOCX ou TXT'},{status:415});return NextResponse.json({error:'Não foi possível ler o arquivo'},{status:422})}
 }else if(typeof pasted==='string')text=pasted;
 else return NextResponse.json({error:'Envie um arquivo ou cole o texto'},{status:400});
 text=text.replace(/\u0000/g,'').replace(/[ \t]+\n/g,'\n').trim().slice(0,MAX_CHARS);
 if(!text)return NextResponse.json({error:'Nenhum texto encontrado no arquivo (PDF escaneado?). Cole o texto manualmente.'},{status:422});
 return NextResponse.json({text,detected:detectSkills(text)});
}catch(e){return fail(e)}}
