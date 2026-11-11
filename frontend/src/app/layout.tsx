import './globals.css';import type {Metadata} from 'next';import {Shell} from '@/components/shell';
export const metadata:Metadata={title:'Ache Aqui',description:'Descubra e organize oportunidades profissionais'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>}
