"""Coletor opcional; utiliza apenas endpoints internos protegidos pelo API_TOKEN."""
import json, os, socket, time, logging, urllib.request, urllib.error
from urllib.parse import urlparse
logging.basicConfig(level=logging.INFO,format='%(asctime)s %(levelname)s %(message)s')
# Fora do Docker o backend fica em localhost:3001; no Compose, defina BACKEND_INTERNAL_URL=http://backend:3001
API=(os.environ.get('BACKEND_INTERNAL_URL') or os.environ.get('BACKEND_URL') or 'http://localhost:3001').rstrip('/')
TOKEN=os.environ.get('API_TOKEN','')
POLL=max(60,int(os.environ.get('SCRAPER_POLL_SECONDS','300')))
LIMIT=min(50,max(1,int(os.environ.get('SCRAPER_MAX_RESULTS','15'))))
last={}
def call(method,path,payload=None):
 data=json.dumps(payload).encode() if payload is not None else None
 req=urllib.request.Request(API+path,data=data,method=method,headers={'x-api-token':TOKEN,'content-type':'application/json'})
 try:
  with urllib.request.urlopen(req,timeout=45) as r:return json.load(r)
 except urllib.error.HTTPError as exc:
  if exc.code==401:raise RuntimeError(f'Backend {API} recusou o API_TOKEN (401); use o mesmo valor definido em backend/.env') from None
  raise RuntimeError(f'Backend {API} respondeu HTTP {exc.code} em {method} {path}') from None
 except urllib.error.URLError as exc:
  if isinstance(exc.reason,socket.gaierror):raise RuntimeError(f'Host do backend não resolve: {API}. Fora do Docker defina BACKEND_INTERNAL_URL=http://localhost:3001') from None
  raise RuntimeError(f'Backend inacessível em {API}: {exc.reason}') from None
def collect(search):
 from jobspy import scrape_jobs
 mode=search.get('modality','REMOTE')
 kwargs={'site_name':['indeed'],'search_term':search['query'],'results_wanted':LIMIT,'hours_old':72,'country_indeed':'Brazil'}
 if mode=='REMOTE':kwargs['is_remote']=True
 if search.get('location'):kwargs['location']=search['location']
 frame=scrape_jobs(**kwargs)
 result=[]
 for row in frame.to_dict('records'):
  url=str(row.get('job_url') or '')
  if urlparse(url).scheme not in ('http','https'):continue
  title=str(row.get('title') or '').strip();company=str(row.get('company') or '').strip()
  if not title or not company:continue
  result.append({'title':title[:300],'company':company[:300],'description':str(row.get('description') or 'Descrição não fornecida'), 'url':url,'location':str(row.get('location') or '') or None,'modality':'REMOTE' if row.get('is_remote') else None,'salary':None,'source':'JOBSPY_INDEED','sourceId':None})
 return result

def main():
 if not TOKEN:raise RuntimeError('API_TOKEN obrigatório')
 logging.info('Backend: %s',API)
 while True:
  try:
   searches=call('GET','/api/searches')
   now=time.time()
   for s in searches:
    if not s.get('enabled'):continue
    sid=s['id']; interval=max(1,int(s.get('intervalHours',24)))*3600
    if now-last.get(sid,0)<interval:continue
    last[sid]=now
    try:
     jobs=collect(s)
     counts=call('POST','/api/internal/ingest',{'searchId':sid,'jobs':jobs})
     call('POST','/api/internal/runs',{'searchId':sid,'status':'SUCCESS','found':len(jobs)})
     logging.info('Busca %s: %d vagas (%s novas)',sid,len(jobs),counts.get('created'))
    except Exception as exc:
     logging.warning('Busca %s falhou: %s',sid,str(exc)[:200])
     try:call('POST','/api/internal/runs',{'searchId':sid,'status':'FAILED','error':str(exc)[:500]})
     except Exception as exc2:logging.error('Falha ao registrar execução: %s',exc2)
  except RuntimeError as exc:logging.error('Falha ao consultar buscas: %s',exc)
  except Exception:logging.exception('Falha ao consultar buscas')
  time.sleep(POLL)
if __name__=='__main__':main()
