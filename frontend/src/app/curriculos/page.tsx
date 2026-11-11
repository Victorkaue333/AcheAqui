'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {api} from '@/lib/api';
import {Upload,Sparkles,Check,X,Plus,Download,FileText,Target} from 'lucide-react';

type Profile={name:string;email:string|null;headline:string|null;location:string|null;bio:string|null;skills:string[];resumeText:string|null};
type Variant={id:string;jobId:string;content:string;status:'DRAFT'|'APPROVED';createdAt:string;job:{title:string;company:string}};
const blank:Profile={name:'',email:'',headline:'',location:'',bio:'',skills:[],resumeText:''};
const norm=(s:string)=>s.trim().toLowerCase();

export default function Curriculos(){
 const[profile,setProfile]=useState<Profile>(blank);
 const[hasProfile,setHasProfile]=useState(false);
 const[confirmed,setConfirmed]=useState<string[]>([]);
 const[detected,setDetected]=useState<string[]>([]);
 const[text,setText]=useState('');
 const[manual,setManual]=useState('');
 const[extracting,setExtracting]=useState(false);
 const[saving,setSaving]=useState(false);
 const[message,setMessage]=useState('');
 const[variants,setVariants]=useState<Variant[]>([]);
 const[editing,setEditing]=useState<Record<string,string>>({});
 const file=useRef<HTMLInputElement>(null);
 const loadVariants=()=>api<Variant[]>('resume-variants').then(setVariants).catch(e=>setMessage(e.message));
 useEffect(()=>{
  api<Profile|null>('profile').then(p=>{if(p){setProfile({...blank,...p});setHasProfile(true);setConfirmed(p.skills||[]);setText(p.resumeText||'')}}).catch(e=>setMessage(e.message));
  loadVariants();
 },[]);

 async function extract(e:React.FormEvent){
  e.preventDefault();setExtracting(true);setMessage('');
  const form=new FormData();const f=file.current?.files?.[0];
  if(f)form.append('file',f);else if(text.trim())form.append('text',text);else{setMessage('Envie um arquivo ou cole o texto.');setExtracting(false);return}
  try{const r=await api<{text:string;detected:string[]}>('resume/import',{method:'POST',body:form});setText(r.text);setDetected(r.detected.filter(d=>!confirmed.some(c=>norm(c)===norm(d))));setMessage(`${r.detected.length} tecnologia(s) detectada(s). Confirme as que você domina.`)}
  catch(err){setMessage((err as Error).message)}finally{setExtracting(false)}
 }
 const confirm=(s:string)=>{setConfirmed(c=>c.some(x=>norm(x)===norm(s))?c:[...c,s]);setDetected(d=>d.filter(x=>norm(x)!==norm(s)))};
 const discard=(s:string)=>setDetected(d=>d.filter(x=>norm(x)!==norm(s)));
 const remove=(s:string)=>setConfirmed(c=>c.filter(x=>norm(x)!==norm(s)));
 function addManual(e:React.FormEvent){e.preventDefault();manual.split(',').map(s=>s.trim()).filter(Boolean).forEach(confirm);setManual('')}

 async function save(e:React.FormEvent){
  e.preventDefault();setSaving(true);setMessage('');
  try{
   // Perfil inteiro de volta: PUT substitui todos os campos.
   await api('profile',{method:'PUT',body:JSON.stringify({...profile,email:profile.email||'',headline:profile.headline||'',location:profile.location||'',bio:profile.bio||'',skills:confirmed,resumeText:text})});
   setHasProfile(true);
   const r=await api<{evaluated:number;compatible:number}>('matches/recompute',{method:'POST',body:'{}'});
   setMessage(`Perfil salvo. ${r.evaluated} vaga(s) avaliada(s), ${r.compatible} compatível(is).`);
  }catch(err){setMessage((err as Error).message)}finally{setSaving(false)}
 }
 async function patch(v:Variant,status:Variant['status']){
  try{const content=editing[v.id]??v.content;await api('resume-variants',{method:'PATCH',body:JSON.stringify({id:v.id,content,status})});setEditing(e=>{const n={...e};delete n[v.id];return n});loadVariants();setMessage(status==='APPROVED'?'Currículo aprovado.':'Rascunho salvo.')}
  catch(err){setMessage((err as Error).message)}
 }
 function download(v:Variant){
  const blob=new Blob([editing[v.id]??v.content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=`curriculo-${v.job.company}-${v.job.title}.txt`.replace(/[^\w.-]+/g,'-');a.click();URL.revokeObjectURL(url);
 }

 return <div className="space-y-7">
  <header><h1 className="text-3xl font-bold">Currículos</h1><p className="muted mt-1">Importe seu currículo, confirme as tecnologias que domina e prepare uma versão por vaga.</p></header>
  {message&&<p role="status" className="text-sm font-medium">{message}</p>}
  <div className="grid xl:grid-cols-[1fr_380px] gap-5 items-start">
   <section className="space-y-5">
    <form onSubmit={extract} className="panel p-6 space-y-4">
     <div className="flex items-center gap-3"><span className="metric-icon"><Upload size={20}/></span><div><h2 className="font-bold text-lg">Importar currículo</h2><p className="muted text-sm">PDF, DOCX ou TXT até 5 MB, ou cole o texto abaixo. Nada é salvo antes de você confirmar.</p></div></div>
     <input ref={file} type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" className="field" aria-label="Arquivo do currículo"/>
     <label className="block text-sm font-medium">Texto do currículo<textarea className="field mt-2" rows={10} value={text} onChange={e=>setText(e.target.value)} placeholder="Cole aqui o conteúdo do seu currículo ou envie um arquivo acima."/></label>
     <button className="btn inline-flex items-center gap-2" disabled={extracting}><Sparkles size={16}/>{extracting?'Extraindo...':'Extrair informações'}</button>
    </form>
    <form onSubmit={save} className="panel p-6 space-y-4">
     <div className="flex items-center gap-3"><span className="metric-icon"><Target size={20}/></span><div><h2 className="font-bold text-lg">Tecnologias</h2><p className="muted text-sm">Só o que você confirmar entra no perfil e na compatibilidade. Termos fora da lista conhecida ficam no perfil, mas não pontuam.</p></div></div>
     {!hasProfile&&<label className="block text-sm font-medium">Seu nome<input required className="field mt-2" value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/></label>}
     <div><p className="text-sm font-medium">Detectadas no currículo <span className="muted">(clique para confirmar)</span></p>
      <div className="flex flex-wrap gap-2 mt-2">{detected.map(s=><span key={s} className="chip inline-flex items-center gap-1 text-sm"><button type="button" aria-pressed={false} aria-label={`Confirmar ${s}`} onClick={()=>confirm(s)} className="inline-flex items-center gap-1"><Check size={14}/>{s}</button><button type="button" aria-label={`Descartar ${s}`} onClick={()=>discard(s)}><X size={14}/></button></span>)}{detected.length===0&&<span className="muted text-sm">Nenhuma sugestão pendente.</span>}</div></div>
     <div><p className="text-sm font-medium">Confirmadas</p>
      <div className="flex flex-wrap gap-2 mt-2">{confirmed.map(s=><span key={s} className="badge inline-flex items-center gap-1 text-sm" style={{background:'var(--brand-soft)',color:'#ff783d'}}>{s}<button type="button" aria-label={`Remover ${s}`} onClick={()=>remove(s)}><X size={14}/></button></span>)}{confirmed.length===0&&<span className="muted text-sm">Nenhuma tecnologia confirmada.</span>}</div></div>
     <div className="flex gap-2"><input className="field" value={manual} onChange={e=>setManual(e.target.value)} placeholder="Adicionar manualmente (vírgula separa)" aria-label="Adicionar tecnologia"/><button type="button" className="btn-secondary inline-flex items-center gap-1 shrink-0" onClick={addManual}><Plus size={14}/> Adicionar</button></div>
     <div className="flex items-center gap-3"><button className="btn" disabled={saving}>{saving?'Salvando...':'Salvar e calcular compatibilidade'}</button><Link className="text-sm font-bold text-accent" href="/dashboard">Ver dashboard</Link></div>
    </form>
   </section>
   <aside className="panel p-6 space-y-4">
    <div className="flex items-center gap-3"><span className="metric-icon"><FileText size={20}/></span><div><h2 className="font-bold text-lg">Currículos por vaga</h2><p className="muted text-sm">Rascunho determinístico: reordena suas competências e anexa o texto-base. Revise antes de usar.</p></div></div>
    {variants.length===0&&<p className="muted text-sm">Nenhum ainda. Em <Link className="text-accent font-bold" href="/vagas">Explorar vagas</Link>, clique em "Preparar currículo".</p>}
    {variants.map(v=><article key={v.id} className="space-y-2 border-t pt-3" style={{borderColor:'var(--line)'}}>
     <div className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="font-bold truncate">{v.job.title}</p><p className="muted text-sm truncate">{v.job.company}</p></div><span className={v.status==='APPROVED'?'badge':'chip'}>{v.status==='APPROVED'?'Aprovado':'Rascunho'}</span></div>
     <textarea className="field text-sm" rows={6} value={editing[v.id]??v.content} onChange={e=>setEditing(x=>({...x,[v.id]:e.target.value}))} aria-label={`Currículo para ${v.job.title}`}/>
     <div className="flex flex-wrap gap-2"><button type="button" className="btn-secondary text-sm" onClick={()=>patch(v,'DRAFT')}>Salvar rascunho</button><button type="button" className="btn text-sm inline-flex items-center gap-1" onClick={()=>patch(v,'APPROVED')}><Check size={14}/> Aprovar</button><button type="button" className="btn-secondary text-sm inline-flex items-center gap-1" onClick={()=>download(v)}><Download size={14}/> Baixar .txt</button></div>
    </article>)}
   </aside>
  </div>
 </div>;
}
