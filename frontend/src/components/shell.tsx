'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useState} from 'react';
import {LayoutDashboard,Search,SlidersHorizontal,Bookmark,Send,FileText,UserRound,Sun,Moon,Crown} from 'lucide-react';
import {api} from '@/lib/api';
const nav=[{href:'/dashboard',label:'Dashboard',icon:LayoutDashboard},{href:'/vagas',label:'Explorar vagas',icon:Search},{href:'/buscas',label:'Minhas buscas',icon:SlidersHorizontal},{href:'/salvas',label:'Vagas salvas',icon:Bookmark},{href:'/candidaturas',label:'Candidaturas',icon:Send},{href:'/curriculos',label:'Currículos',icon:FileText},{href:'/perfil',label:'Perfil',icon:UserRound}];
// Pages that change saved jobs dispatch this so the sidebar badge refreshes.
export const SAVED_CHANGED='ache:saved-changed';
export function Shell({children}:{children:React.ReactNode}){
 const pathname=usePathname();const router=useRouter();
 const[dark,setDark]=useState(false);const[q,setQ]=useState('');const[name,setName]=useState<string|null>(null);const[saved,setSaved]=useState(0);
 useEffect(()=>{const d=localStorage.getItem('ache-theme')==='dark';setDark(d);document.documentElement.classList.toggle('dark',d)},[]);
 useEffect(()=>{api<{name:string}|null>('profile').then(p=>setName(p?.name||null)).catch(()=>setName(null))},[pathname]);
 useEffect(()=>{const load=()=>api<{saved:number}>('stats').then(s=>setSaved(s.saved??0)).catch(()=>{});load();window.addEventListener(SAVED_CHANGED,load);return()=>window.removeEventListener(SAVED_CHANGED,load)},[pathname]);
 function toggle(){const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);localStorage.setItem('ache-theme',d?'dark':'light')}
 function search(e:React.FormEvent){e.preventDefault();const t=q.trim();router.push(t?`/vagas?q=${encodeURIComponent(t)}`:'/vagas')}
 return <div className="min-h-screen md:flex">
  <aside className="md:w-64 md:min-h-screen border-b md:border-b-0 md:border-r p-5 shrink-0" style={{borderColor:'var(--line)'}}>
   <Link href="/dashboard" className="block mb-9" aria-label="Ache Aqui"><img src="/brand/logo-horizontal-principal.svg" alt="Ache Aqui" className="h-8 w-auto dark:hidden"/><img src="/brand/logo-horizontal-negativo.svg" alt="" aria-hidden="true" className="h-8 w-auto hidden dark:block"/></Link>
   <nav className="grid grid-cols-2 md:grid-cols-1 gap-1">{nav.map(n=>{const active=pathname===n.href||pathname.startsWith(n.href+'/');return <Link className={`navlink text-sm${active?' active':''}`} aria-current={active?'page':undefined} key={n.href} href={n.href}><n.icon size={18}/><span className="flex-1">{n.label}</span>{n.href==='/salvas'&&saved>0&&<span className="nav-count" aria-label={`${saved} vagas salvas`}>{saved}</span>}</Link>})}</nav>
   <div className="hidden md:block rounded-2xl p-5 mt-8" style={{background:'var(--brand-soft)'}}><Crown className="text-accent"/><p className="font-bold mt-3">Melhore seu perfil</p><p className="muted text-sm mt-1">Complete suas informações para receber vagas mais aderentes.</p><Link href="/perfil" className="btn-secondary inline-block mt-4 text-sm font-bold text-accent" style={{borderColor:'#ff783d'}}>Completar perfil</Link></div>
  </aside>
  <div className="flex-1 min-w-0">
   <header className="topbar max-w-7xl w-full mx-auto">
    <form role="search" onSubmit={search} className="topbar-search"><Search size={18} className="muted shrink-0" aria-hidden="true"/><input aria-label="Buscar vagas, empresas ou tecnologias" placeholder="Buscar vagas, empresas ou tecnologias..." value={q} onChange={e=>setQ(e.target.value)}/></form>
    <div className="flex items-center gap-2 ml-auto">
     <button type="button" className="icon-btn" onClick={toggle} aria-pressed={dark} aria-label={dark?'Usar tema claro':'Usar tema escuro'} title={dark?'Tema claro':'Tema escuro'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
     <Link href="/perfil" className="user-chip" aria-label={name?`Perfil de ${name}`:'Seu perfil'}><span className="avatar" aria-hidden="true">{name?name.trim()[0]?.toUpperCase():<UserRound size={18}/>}</span><span className="hidden sm:inline font-semibold truncate max-w-40">{name||'Seu perfil'}</span></Link>
    </div>
   </header>
   <main className="p-5 md:p-9 max-w-7xl w-full mx-auto">{children}</main>
  </div>
 </div>
}
