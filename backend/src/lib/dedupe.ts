/** Normaliza para comparação: minúsculas, sem acentos, sem pontuação, espaços colapsados. */
export function normalize(text:string){
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}
/** Mesma vaga em fontes diferentes: título + empresa normalizados (RB-SF-2). */
export function fingerprint(title:string, company:string){ return `${normalize(title)}|${normalize(company)}`; }
/** Vaga mais antiga com o mesmo fingerprint e outra URL vira a original; aponta sempre para a raiz. */
export function duplicateTarget(original:{id:string;duplicateOfId:string|null;createdAt:Date}|null, existingCreatedAt?:Date|null){
  if(!original||(existingCreatedAt&&original.createdAt>=existingCreatedAt))return null;
  return original.duplicateOfId??original.id;
}
