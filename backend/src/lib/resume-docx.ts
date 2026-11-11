// DOCX do currículo por vaga (ADR-11). Lê o texto da variante: 1ª linha = nome, título de seção reconhecido (isHeading) = Heading 1, "•"/"-" = bullet.
import {Document,HeadingLevel,Packer,Paragraph} from 'docx';
import {isHeading} from './ats';

const BULLET=/^\s*[-•*▪●◦–]\s+/;
export async function resumeToDocx(content:string):Promise<Buffer> {
 const lines=content.split(/\r?\n/).map(l=>l.trim());
 const first=lines.findIndex(Boolean);
 const children=lines.flatMap((l,i)=>{
  if(!l)return [];
  if(i===first)return [new Paragraph({text:l,heading:HeadingLevel.TITLE})];
  if(isHeading(l))return [new Paragraph({text:l.replace(/:$/,''),heading:HeadingLevel.HEADING_1})];
  if(BULLET.test(l))return [new Paragraph({text:l.replace(BULLET,''),bullet:{level:0}})];
  return [new Paragraph({text:l})];
 });
 return Packer.toBuffer(new Document({sections:[{children}]}));
}
