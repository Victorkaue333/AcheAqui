import {NextRequest,NextResponse} from 'next/server';import {z} from 'zod';
import {guard,fail} from '@/lib/http';import {detectSkills} from '@/lib/matching';
import {AiNotConfigured,aiConfigured,generate} from '@/lib/ollama';import {EXTRACT_SYSTEM,buildExtractPrompt,parseProposal} from '@/lib/resume-base';
// Só PROPÕE: nada é gravado (RB-MC-1). detectedSkills vai em toda resposta para a tela sugerir termos sem IA. Texto nunca vai para log.
export async function POST(req:NextRequest){const denied=guard(req);if(denied)return denied;try{
 // 12k caracteres cabem no num_ctx padrão (8192 tokens) com prompt e resposta.
 const {text}=z.object({text:z.string().trim().min(1).max(12_000)}).parse(await req.json());
 const detectedSkills=detectSkills(text);
 if(!aiConfigured())return NextResponse.json({error:'IA local não configurada',detectedSkills},{status:503});
 let raw:string;
 try{raw=await generate(buildExtractPrompt(text),{system:EXTRACT_SYSTEM,json:true,timeoutMs:120_000})}
 catch(e){
  if(e instanceof AiNotConfigured)return NextResponse.json({error:'IA local não configurada',detectedSkills},{status:503});
  console.error('Falha na IA local',e instanceof Error?e.name:'unknown');
  return NextResponse.json({error:'IA local indisponível ou sem resposta a tempo. Preencha manualmente.',detectedSkills},{status:502});
 }
 const proposal=parseProposal(raw);
 if(!proposal)return NextResponse.json({error:'A IA devolveu uma proposta inválida. Preencha manualmente.',detectedSkills},{status:502});
 // shortcut: nome do modelo repete o padrão de ollama.ts (não exportado); manter os dois iguais.
 return NextResponse.json({proposal,model:process.env.OLLAMA_MODEL||'llama3.1',detectedSkills});
}catch(e){return fail(e)}}
