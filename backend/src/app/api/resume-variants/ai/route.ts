import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {db} from '@/lib/db';import {guard,fail} from '@/lib/http';import {detectSkills} from '@/lib/matching';
import {AiNotConfigured,aiConfigured,generate} from '@/lib/ollama';import {AI_SYSTEM,aiFacts,buildAiPrompt,inventionWarnings} from '@/lib/resume-template';
// Só PROPÕE (RB-AG-2): devolve o texto para a tela comparar; nada é gravado aqui. Prompt e currículo nunca vão para log.
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 const {id,kind}=z.object({id:z.string().min(1),kind:z.enum(['resume','cover'])}).parse(await req.json());
 if(!aiConfigured())return NextResponse.json({error:'IA local não configurada (OLLAMA_URL). Use o rascunho determinístico.'},{status:503});
 const [variant,profile]=await Promise.all([db.resumeVariant.findUnique({where:{id},include:{job:{select:{title:true,company:true,description:true}}}}),db.profile.findFirst()]);
 if(!variant)return NextResponse.json({error:'Currículo por vaga não encontrado'},{status:404});
 const facts=aiFacts(variant.content,profile?.skills??[]);
 let proposal:string;
 try{proposal=await generate(buildAiPrompt(kind,facts,variant.job),{system:AI_SYSTEM})}
 catch(e){
  if(e instanceof AiNotConfigured)return NextResponse.json({error:e.message},{status:503});
  console.error('Falha na IA local',e instanceof Error?e.name:'unknown');
  return NextResponse.json({error:'IA local indisponível ou sem resposta a tempo. Tente de novo ou use o rascunho.'},{status:502});
 }
 if(!proposal)return NextResponse.json({error:'A IA local devolveu resposta vazia.'},{status:502});
 // shortcut: nome do modelo repete o padrão de ollama.ts (não exportado); manter os dois iguais.
 return NextResponse.json({proposal,model:process.env.OLLAMA_MODEL||'llama3.1',warnings:inventionWarnings(proposal,facts,detectSkills)});
}catch(e){return fail(e)}}
