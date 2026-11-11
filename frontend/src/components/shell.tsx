'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useRef,useState} from 'react';
import {LayoutDashboard,Search,SlidersHorizontal,Bookmark,Send,FileText,FilePlus2,UserRound,Sun,Moon,Crown,Menu,X,PanelLeftClose,PanelLeftOpen} from 'lucide-react';
import {api} from '@/lib/api';import {useEvents} from '@/lib/useEvents';
const nav=[{href:'/dashboard',label:'Dashboard',icon:LayoutDashboard},{href:'/vagas',label:'Explorar vagas',icon:Search},{href:'/buscas',label:'Minhas buscas',icon:SlidersHorizontal},{href:'/salvas',label:'Vagas salvas',icon:Bookmark},{href:'/candidaturas',label:'Candidaturas',icon:Send},{href:'/montar-curriculo',label:'Montar currículo',icon:FilePlus2},{href:'/curriculos',label:'Currículos',icon:FileText},{href:'/perfil',label:'Perfil',icon:UserRound}];
// Pages that change saved jobs dispatch this so the sidebar badge refreshes.
export const SAVED_CHANGED='ache:saved-changed';
const isDesktop=()=>window.matchMedia('(min-width:768px)').matches;
export function Shell({children}:{children:React.ReactNode}){
 const pathname=usePathname();const router=useRouter();
 const[dark,setDark]=useState(false);const[q,setQ]=useState('');const[name,setName]=useState<string|null>(null);const[saved,setSaved]=useState(0);
 // collapsed = desktop icons-only (persisted in ache-nav); drawer = mobile overlay (transient).
 const[collapsed,setCollapsed]=useState(false);const[drawer,setDrawer]=useState(false);const closeRef=useRef<HTMLButtonElement>(null);const menuRef=useRef<HTMLButtonElement>(null);const wasOpen=useRef(false);
 useEffect(()=>{const d=localStorage.getItem('ache-theme')==='dark';setDark(d);document.documentElement.classList.toggle('dark',d);
  setCollapsed(document.documentElement.dataset.nav==='collapsed'); // set before paint by the boot script in layout.tsx
  const id=requestAnimationFrame(()=>document.documentElement.classList.add('nav-ready'));return()=>cancelAnimationFrame(id)},[]);
 useEffect(()=>{setDrawer(false);api<{name:string}|null>('profile').then(p=>setName(p?.name||null)).catch(()=>setName(null))},[pathname]);
 useEffect(()=>{const load=()=>api<{saved:number}>('stats').then(s=>setSaved(s.saved??0)).catch(()=>{});load();window.addEventListener(SAVED_CHANGED,load);return()=>window.removeEventListener(SAVED_CHANGED,load)},[pathname]);
 // The shell keeps the single shared SSE connection alive across navigations.
 useEvents({applications:()=>window.dispatchEvent(new Event(SAVED_CHANGED))});
 // .icon-btn sets display after Tailwind utilities, hence the ! variants above.
 useEffect(()=>{if(drawer)closeRef.current?.focus();else if(wasOpen.current&&!isDesktop())menuRef.current?.focus();wasOpen.current=drawer},[drawer]);
 function setNav(c:boolean){setCollapsed(c);const r=document.documentElement;if(c)r.dataset.nav='collapsed';else delete r.dataset.nav;localStorage.setItem('ache-nav',c?'collapsed':'open')}
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{
  if(e.key==='Escape'){setDrawer(false);return}
  if(e.key!=='['||e.ctrlKey||e.metaKey||e.altKey)return;
  const t=e.target as HTMLElement|null;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
  e.preventDefault();if(isDesktop())setNav(document.documentElement.dataset.nav!=='collapsed');else setDrawer(o=>!o);
 };window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 function toggle(){const d=!dark;const r=document.documentElement;r.classList.add('theme-fade');setDark(d);r.classList.toggle('dark',d);localStorage.setItem('ache-theme',d?'dark':'light');setTimeout(()=>r.classList.remove('theme-fade'),350)}
 function search(e:React.FormEvent){e.preventDefault();const t=q.trim();router.push(t?`/vagas?q=${encodeURIComponent(t)}`:'/vagas')}
 return <div className="min-h-screen md:flex">
  {drawer&&<button type="button" tabIndex={-1} aria-label="Fechar menu" className="nav-backdrop md:hidden" onClick={()=>setDrawer(false)}/>}
  <aside id="sidebar" aria-label="Navegação principal" className={`sidebar fixed inset-y-0 left-0 z-40 overflow-y-auto border-r p-5 shrink-0 md:static md:z-auto md:min-h-screen md:translate-x-0 md:visible ${drawer?'translate-x-0 visible':'-translate-x-full invisible'}`} style={{borderColor:'var(--line)'}}>
   <div className="flex items-center justify-between gap-2 mb-9">
    <Link href="/dashboard" className="block" aria-label="Ache Aqui" title={collapsed?'Ache Aqui':undefined}>
     <span className="logo-full"><img src="/brand/logo-horizontal-principal.svg" alt="Ache Aqui" className="h-8 w-auto dark:hidden"/><img src="/brand/logo-horizontal-negativo.svg" alt="" aria-hidden="true" className="h-8 w-auto hidden dark:block"/></span>
     <span className="logo-mark"><img src="/brand/simbolo-carvao-laranja.svg" alt="" aria-hidden="true" className="h-8 w-8 dark:hidden"/><img src="/brand/simbolo-branco-laranja.svg" alt="" aria-hidden="true" className="h-8 w-8 hidden dark:block"/></span>
    </Link>
    <button ref={closeRef} type="button" className="icon-btn md:!hidden" onClick={()=>setDrawer(false)} aria-label="Fechar menu"><X size={20}/></button>
   </div>
   <nav className="grid gap-1">{nav.map(n=>{const active=pathname===n.href||pathname.startsWith(n.href+'/');return <Link className={`navlink text-sm${active?' active':''}`} aria-current={active?'page':undefined} key={n.href} href={n.href} title={collapsed?n.label:undefined}><n.icon size={18} className="shrink-0" aria-hidden="true"/><span className="nav-label flex-1">{n.label}</span>{n.href==='/salvas'&&saved>0&&<span className="nav-count" aria-label={`${saved} vagas salvas`}>{saved}</span>}</Link>})}</nav>
   <div className="sidebar-promo hidden md:block rounded-2xl p-5 mt-8" style={{background:'var(--brand-soft)'}}><Crown className="text-accent"/><p className="font-bold mt-3">Melhore seu perfil</p><p className="muted text-sm mt-1">Complete suas informações para receber vagas mais aderentes.</p><Link href="/perfil" className="btn-secondary inline-block mt-4 text-sm font-bold text-accent" style={{borderColor:'#ff783d'}}>Completar perfil</Link></div>
  </aside>
  <div className="flex-1 min-w-0">
   <header className="topbar max-w-7xl w-full mx-auto">
    <button ref={menuRef} type="button" className="icon-btn md:!hidden shrink-0" onClick={()=>setDrawer(true)} aria-controls="sidebar" aria-expanded={drawer} aria-label="Abrir menu" title="Menu ([)"><Menu size={20}/></button>
    <button type="button" className="icon-btn !hidden md:!inline-flex shrink-0" onClick={()=>setNav(!collapsed)} aria-controls="sidebar" aria-expanded={!collapsed} aria-label={collapsed?'Expandir menu lateral':'Recolher menu lateral'} title={`${collapsed?'Expandir':'Recolher'} menu ([)`}>{collapsed?<PanelLeftOpen size={20}/>:<PanelLeftClose size={20}/>}</button>
    <form role="search" onSubmit={search} className="topbar-search"><Search size={18} className="muted shrink-0" aria-hidden="true"/><input aria-label="Buscar vagas, empresas ou tecnologias" placeholder="Buscar vagas, empresas ou tecnologias..." value={q} onChange={e=>setQ(e.target.value)}/></form>
    <div className="flex items-center gap-2 ml-auto">
     <button type="button" className="icon-btn" onClick={toggle} aria-pressed={dark} aria-label={dark?'Usar tema claro':'Usar tema escuro'} title={dark?'Tema claro':'Tema escuro'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
     <Link href="/perfil" className="user-chip" aria-label={name?`Perfil de ${name}`:'Seu perfil'}><span className="avatar" aria-hidden="true">{name?name.trim()[0]?.toUpperCase():<UserRound size={18}/>}</span><span className="hidden sm:inline font-semibold truncate max-w-40">{name||'Seu perfil'}</span></Link>
    </div>
   </header>
   <main key={pathname} className="page-enter p-5 md:p-9 max-w-7xl w-full mx-auto">{children}</main>
  </div>
 </div>
}
