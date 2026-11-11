export async function api<T>(route:string,options?:RequestInit):Promise<T>{
 const isForm=typeof FormData!=='undefined'&&options?.body instanceof FormData; // FormData define o próprio content-type (boundary)
 const res=await fetch(`/api/proxy/${route}`,{...options,headers:{...(isForm?{}:{'content-type':'application/json'}),...options?.headers},cache:'no-store'});
 const data=await res.json();
 if(!res.ok)throw new Error(data.error||'Falha na operação');
 return data as T;
}
