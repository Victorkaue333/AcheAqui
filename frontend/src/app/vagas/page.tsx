'use client';
import {Suspense,useEffect,useRef,useState} from 'react';import {useRouter,useSearchParams} from 'next/navigation';import Link from 'next/link';
import {api} from '@/lib/api';import {useEvents} from '@/lib/useEvents';
import {ExternalLink,FileText,EyeOff,Undo2,BadgeCheck,FileSearch} from 'lucide-react';
// Contrato: docs/spec/features/busca-e-fontes.md (GET/PATCH /api/jobs) e busca-pelo-curriculo.md (POST /api/searches/from-profile).
type Job={id:string;title:string;company:string;description:string;url:string;location:string|null;modality:string|null;source:string;score?:number|null;ignored?:boolean;duplicateOfId?:string|null};
type Result={items:Job[];total:number;page:number;pageSize:number;sources?:string[]};
const MODALITY:Record<string,string>={REMOTE:'Remoto',HYBRID:'Híbrido',ONSITE:'Presencial'};
const SOURCE:Record<string,string>={MANUAL:'Manual',jobspy_indeed:'Indeed',remotive:'Remotive',arbeitnow:'Arbeitnow',adzuna:'Adzuna',jooble:'Jooble'};
const DAYS=[['','Qualquer data'],['1','Últimas 24 h'],['3','Últimos 3 dias'],['7','Últimos 7 dias'],['30','Últimos 30 dias']] as const;
const EMPTY={title:'',company:'',url:'',description:'',location:'',modality:'REMOTE'};
const SORT_KEY='ache-vagas-sort'; // só a escolha explícita do usuário é guardada (RB-BC-8)
// useSearchParams precisa de Suspense para o build estático do Next.
export default function Page(){return <Suspense><Vagas/></Suspense>}
function Vagas(){
 const router=useRouter();const urlQ=useSearchParams().get('q')||''; // ?q= vem da busca global do topo
 const[f,setF]=useState({q:urlQ,modality:'',source:'',days:'',sort:'',ignored:false}); // sort '' = ainda resolvendo o padrão
 const[qInput,setQInput]=useState(urlQ);const[page,setPage]=useState(1);
 const[data,setData]=useState<Result|null>(null);const[sources,setSources]=useState<string[]>([]);
 const[message,setMessage]=useState('');const[form,setForm]=useState(EMPTY);
 const[fresh,setFresh]=useState<Set<string>>(new Set());const freshTimer=useRef<ReturnType<typeof setTimeout>>(undefined);
 const[cv,setCv]=useState({busy:false,text:'',link:false});const seq=useRef(0); // seq: resposta antiga não sobrescreve a mais nova
 const set=(patch:Partial<typeof f>)=>{setF(v=>({...v,...patch}));setPage(1)}; // qualquer filtro volta à página 1
 const load=()=>{
  if(!f.sort)return Promise.resolve();const n=++seq.current;
  const p=new URLSearchParams({page:String(page),sort:f.sort});
  if(f.q)p.set('q',f.q);if(f.modality)p.set('modality',f.modality);if(f.source)p.set('source',f.source);if(f.days)p.set('days',f.days);if(f.ignored)p.set('ignored','1');
  return api<Result>(`jobs?${p}`).then(r=>{if(n!==seq.current)return;setData(r);if(r.sources?.length)setSources(r.sources)}).catch(e=>{setMessage(e.message);setData(d=>d??{items:[],total:0,page:1,pageSize:20})});
 };
 useEffect(()=>{setQInput(urlQ);setF(v=>v.q===urlQ?v:{...v,q:urlQ});setPage(1)},[urlQ]);
 useEffect(()=>{ // RB-BC-8: escolha salva vence; sem ela, quem tem perfil vê "Maior compatibilidade"
  let saved:string|null=null;try{saved=localStorage.getItem(SORT_KEY)}catch{}
  const apply=(sort:string)=>setF(v=>v.sort?v:{...v,sort});
  if(saved==='recent'||saved==='score')apply(saved);else api<unknown>('profile').then(p=>apply(p?'score':'recent')).catch(()=>apply('recent'));
 },[]);
 useEffect(()=>{load()},[f,page]);
 const loadRef=useRef(load);loadRef.current=load;const recomputeTimer=useRef<ReturnType<typeof setTimeout>>(undefined);
 useEvents({
  jobs:e=>{load();
   // RB-BC-9: a ingestão não pontua; em "score" recalcula (agrupando rajadas) para as vagas novas não ficarem no fim.
   if(f.sort==='score'){clearTimeout(recomputeTimer.current);recomputeTimer.current=setTimeout(()=>{api('matches/recompute',{method:'POST',body:'{}'}).then(()=>loadRef.current()).catch(()=>{})},1500)}
   setFresh(new Set(e.latestIds));clearTimeout(freshTimer.current);freshTimer.current=setTimeout(()=>setFresh(new Set()),6000)},
  reconnect:()=>{load()},
 });
 function submitSearch(e:React.FormEvent){e.preventDefault();const t=qInput.trim();if(t===urlQ)load();else router.replace(t?`/vagas?q=${encodeURIComponent(t)}`:'/vagas')}
 async function fromResume(){
  setCv({busy:true,text:'',link:false});
  try{
   // fetch direto: api() descarta o status e o 409 precisa virar link para montar o currículo.
   const res=await fetch('/api/proxy/searches/from-profile',{method:'POST',headers:{'content-type':'application/json'},body:'{}',cache:'no-store'});const d=await res.json();
   if(res.status===409)return setCv({busy:false,text:'Cadastre seu currículo primeiro.',link:true});
   if(!res.ok)throw new Error(d.error||'Falha na operação');
   const {created,skipped}=d as {created:{name:string}[];skipped:string[]};const n=created.length;
   if(!n&&!skipped.length)return setCv({busy:false,text:'Não deu para montar buscas: inclua um cargo (headline) ou competências reconhecidas no currículo.',link:true});
   set({sort:'score'});
   setCv({busy:false,link:false,text:n
    ?`${n} ${n>1?'buscas criadas':'busca criada'} a partir do seu currículo (${created.map(s=>s.name).join(', ')}), coleta em andamento… As vagas novas aparecem aqui ordenadas por compatibilidade.`
    :`As buscas do seu currículo já existem (${skipped.join(', ')}). Use "Executar agora" em Minhas buscas para coletar de novo.`});
  }catch(e){setCv({busy:false,text:(e as Error).message,link:false})}
 }
 async function prepare(jobId:string){setMessage('');try{await api('resume-variants',{method:'POST',body:JSON.stringify({jobId})});router.push('/curriculos')}catch(e){setMessage((e as Error).message)}}
 async function setIgnored(j:Job,ignored:boolean){
  setMessage('');
  try{await api('jobs',{method:'PATCH',body:JSON.stringify({id:j.id,ignored})});setData(d=>d&&{...d,items:d.items.map(x=>x.id===j.id?{...x,ignored}:x)});setMessage(ignored?`"${j.title}" ignorada.`:`"${j.title}" voltou para a lista.`)}
  catch(e){setMessage((e as Error).message)}
 }
 async function add(e:React.FormEvent){e.preventDefault();setMessage('');try{await api('jobs',{method:'POST',body:JSON.stringify(form)});setForm(EMPTY);load();setMessage('Vaga salva.')}catch(e){setMessage((e as Error).message)}}
 const select=(label:string,value:string,onChange:(v:string)=>void,options:readonly (readonly [string,string])[])=><label className="text-sm font-medium">{label}<select className="field mt-1" value={value} onChange={e=>onChange(e.target.value)}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>;
 return <div className="space-y-6">
  <div><h1 className="text-3xl font-bold">Explorar vagas</h1><p className="muted mt-1">Vagas coletadas pelas suas buscas e cadastradas manualmente.</p></div>
  <div className="space-y-2">
   <div className="flex flex-wrap gap-2">
    <form role="search" className="flex gap-2 flex-1 min-w-[16rem]" onSubmit={submitSearch}><input className="field" aria-label="Buscar vagas" value={qInput} onChange={e=>setQInput(e.target.value)} placeholder="Buscar por cargo, empresa, descrição ou local"/><button className="btn">Buscar</button></form>
    <button type="button" className="btn inline-flex items-center gap-2" disabled={cv.busy} onClick={fromResume}><FileSearch size={16} aria-hidden="true"/>{cv.busy?'Criando buscas...':'Buscar com base no meu currículo'}</button>
   </div>
   <p role="status" className="muted text-sm">{cv.text}{cv.link&&<> <Link className="text-accent font-bold" href="/montar-curriculo">Montar currículo</Link></>}</p>
  </div>
  <div className="panel p-4 grid grid-cols-2 lg:grid-cols-5 gap-3 items-end">
   {select('Modalidade',f.modality,v=>set({modality:v}),[['','Todas'],...Object.entries(MODALITY)])}
   {select('Fonte',f.source,v=>set({source:v}),[['','Todas'],...sources.map(s=>[s,SOURCE[s]??s] as const)])}
   {select('Período',f.days,v=>set({days:v}),DAYS)}
   {select('Ordenar por',f.sort,v=>{set({sort:v});try{localStorage.setItem(SORT_KEY,v)}catch{}},[['recent','Mais recentes'],['score','Maior compatibilidade']])}
   <label className="check-option pb-3"><input type="checkbox" checked={f.ignored} onChange={e=>set({ignored:e.target.checked})}/>Mostrar ignoradas</label>
  </div>
  <div className="grid lg:grid-cols-2 gap-5">
   <section className="space-y-3">
    <div className="stagger space-y-3">
     {data?.items.map(j=>{const isNew=fresh.has(j.id);return <article className={`panel p-5 space-y-2${j.ignored?' is-ignored':''}${isNew?' job-new':''}`} key={j.id}>
      <div className="flex items-start gap-3"><h2 className="font-bold text-lg flex-1">{isNew&&<span className="chip chip-new mr-2 align-middle">Nova</span>}{j.title}</h2>{j.score!=null&&<span className="badge !inline-flex items-center gap-1 shrink-0"><BadgeCheck size={13} aria-hidden="true"/>{j.score}% Match</span>}</div>
      <p className="muted text-sm">{j.company} · {j.location||'Local não informado'} · {MODALITY[j.modality||'']||j.modality||'Não informado'} · {SOURCE[j.source]??j.source}{j.ignored?' · Ignorada':''}</p>
      <p className="text-sm whitespace-pre-wrap line-clamp-4">{j.description}</p>
      <div className="flex flex-wrap gap-3 items-center">
       <a className="text-accent font-bold text-sm inline-flex items-center gap-1" href={j.url} target="_blank" rel="noopener noreferrer">Abrir vaga original <ExternalLink size={14}/></a>
       <button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>prepare(j.id)}><FileText size={14}/> Preparar currículo</button>
       {j.ignored
        ?<button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>setIgnored(j,false)} aria-label={`Desfazer: voltar a mostrar ${j.title}`}><Undo2 size={14}/> Desfazer</button>
        :<button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>setIgnored(j,true)} aria-label={`Ignorar ${j.title}`}><EyeOff size={14}/> Ignorar</button>}
      </div>
     </article>})}
    </div>
    {data===null&&[0,1,2].map(i=><div key={i} className="panel p-5 space-y-3" aria-hidden="true"><div className="skeleton h-5 w-2/3"/><div className="skeleton h-4 w-1/2"/><div className="skeleton h-14 w-full"/></div>)}
    {data?.items.length===0&&<div className="panel p-6 muted">Nenhuma vaga encontrada com esses filtros.</div>}
    <div className="flex gap-3 items-center"><button className="btn-secondary" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Anterior</button><span className="muted text-sm">Página {page}{data?` · ${data.total} vagas`:''}</span><button className="btn-secondary" disabled={!data||page*data.pageSize>=data.total} onClick={()=>setPage(p=>p+1)}>Próxima</button></div>
   </section>
   <form onSubmit={add} className="panel p-6 space-y-3 self-start"><h2 className="font-bold text-xl">Adicionar vaga</h2>{([['title','Título'],['company','Empresa'],['url','URL da vaga'],['location','Localização']] as const).map(([key,label])=><label key={key} className="block text-sm">{label}<input className="field mt-1" required={key!=='location'} type={key==='url'?'url':'text'} value={form[key]} onChange={e=>setForm(v=>({...v,[key]:e.target.value}))}/></label>)}<label className="block text-sm">Descrição<textarea required className="field mt-1" rows={5} value={form.description} onChange={e=>setForm(v=>({...v,description:e.target.value}))}/></label><button className="btn">Salvar vaga</button></form>
  </div>
  <p role="status" className="muted">{message}</p>
 </div>;
}
