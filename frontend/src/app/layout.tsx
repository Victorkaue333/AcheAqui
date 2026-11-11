import './globals.css';import type {Metadata} from 'next';import {Shell} from '@/components/shell';
export const metadata:Metadata={title:'Ache Aqui',description:'Descubra e organize oportunidades profissionais'};
// Applies saved theme and sidebar state before first paint (no flash, no load-time transition).
const boot="try{var r=document.documentElement;if(localStorage.getItem('ache-theme')==='dark')r.classList.add('dark');if(localStorage.getItem('ache-nav')==='collapsed')r.dataset.nav='collapsed'}catch(e){}";
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:boot}}/></head><body><Shell>{children}</Shell></body></html>}
