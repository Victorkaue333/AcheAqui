// Cliente mínimo do Ollama local (FR-AI-01). Sem OLLAMA_URL a IA fica desligada e os chamadores usam o fallback determinístico.
export class AiNotConfigured extends Error { constructor(){ super('IA local não configurada (OLLAMA_URL)'); } }
export const aiConfigured = () => Boolean(process.env.OLLAMA_URL);
// Contexto padrão do Ollama é 4096 tokens e trunca em silêncio; currículo + vaga precisam de mais (docs/research/candidaturas-30-por-dia.md §5).
const NUM_CTX = Number(process.env.OLLAMA_NUM_CTX) || 8192;
export async function generate(prompt:string, opts:{system?:string; timeoutMs?:number; json?:boolean} = {}):Promise<string>{
 const base=process.env.OLLAMA_URL; if(!base) throw new AiNotConfigured();
 const model=process.env.OLLAMA_MODEL||'llama3.1';
 const body:Record<string,unknown>={model,prompt,system:opts.system,stream:false,think:false,keep_alive:'10m',options:{temperature:0.2,num_ctx:NUM_CTX}};
 if(opts.json) body.format='json';
 const r=await fetch(new URL('/api/generate',base),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(opts.timeoutMs??180_000),cache:'no-store'});
 if(!r.ok) throw new Error(`Ollama respondeu HTTP ${r.status}`);
 const data=await r.json() as {response?:string};
 return (data.response||'').trim();
}
