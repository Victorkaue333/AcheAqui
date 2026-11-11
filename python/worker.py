"""Coletor opcional; utiliza apenas endpoints internos protegidos pelo API_TOKEN.
Cada ciclo: GET /api/searches -> buscas devidas (estado do banco, RB-SF-1) -> para cada fonte ativa,
um POST /api/internal/ingest e um POST /api/internal/runs.
"""
import json, os, socket, time, logging, urllib.request, urllib.error
from datetime import datetime, timezone
import sources

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
# Fora do Docker o backend fica em localhost:3001; no Compose, defina BACKEND_INTERNAL_URL=http://backend:3001
API = (os.environ.get('BACKEND_INTERNAL_URL') or os.environ.get('BACKEND_URL') or 'http://localhost:3001').rstrip('/')
TOKEN = os.environ.get('API_TOKEN', '')
POLL = max(60, int(os.environ.get('SCRAPER_POLL_SECONDS', '300')))
LIMIT = min(50, max(1, int(os.environ.get('SCRAPER_MAX_RESULTS', '15'))))
# Sem nenhum SUCCESS, tenta de novo após este intervalo em vez de a cada ciclo (evita martelar fonte com erro).
RETRY_SECONDS = 15 * 60


def call(method, path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(API + path, data=data, method=method, headers={'x-api-token': TOKEN, 'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            return json.load(r)
    except urllib.error.HTTPError as exc:
        if exc.code == 401:
            raise RuntimeError(f'Backend {API} recusou o API_TOKEN (401); use o mesmo valor definido em backend/.env') from None
        raise RuntimeError(f'Backend {API} respondeu HTTP {exc.code} em {method} {path}') from None
    except urllib.error.URLError as exc:
        if isinstance(exc.reason, socket.gaierror):
            raise RuntimeError(f'Host do backend não resolve: {API}. Fora do Docker defina BACKEND_INTERNAL_URL=http://localhost:3001') from None
        raise RuntimeError(f'Backend inacessível em {API}: {exc.reason}') from None


def _ts(value):
    return datetime.fromisoformat(value.replace('Z', '+00:00')).timestamp()


def is_due(search, now):
    """Devida se pediram "Executar agora", se nunca rodou, ou se a última execução passou de intervalHours."""
    if not search.get('enabled'):
        return False
    if search.get('runRequestedAt'):
        return True
    runs = search.get('runs') or []
    last = search.get('lastRun') or (runs[0] if runs else None)
    if not last:
        return True
    age = now - _ts(last.get('finishedAt') or last.get('startedAt'))
    if age >= max(1, int(search.get('intervalHours') or 24)) * 3600:
        return True
    if not any(r.get('status') == 'SUCCESS' for r in runs):
        return age >= RETRY_SECONDS
    return False


def run_search(search, active):
    sid = search['id']
    for source in active:
        try:
            jobs = source.fetch(search, LIMIT)
            counts = call('POST', '/api/internal/ingest', {'searchId': sid, 'source': source.name, 'jobs': jobs})
            call('POST', '/api/internal/runs', {'searchId': sid, 'source': source.name, 'status': 'SUCCESS', 'found': len(jobs)})
            logging.info('Busca %s / %s: %d vagas (%s novas, %s duplicatas)', sid, source.name, len(jobs), counts.get('created'), counts.get('duplicates'))
        except Exception as exc:
            error = source.scrub(f'{type(exc).__name__}: {exc}')[:500]
            logging.warning('Busca %s / %s falhou: %s', sid, source.name, error[:200])
            try:
                call('POST', '/api/internal/runs', {'searchId': sid, 'source': source.name, 'status': 'FAILED', 'error': error})
            except Exception as exc2:
                logging.error('Falha ao registrar execução: %s', exc2)


def main():
    if not TOKEN:
        raise RuntimeError('API_TOKEN obrigatório')
    active, notes = sources.load(os.environ.get('SOURCES'))
    for note in notes:
        logging.warning(note)
    if not active:
        raise RuntimeError('Nenhuma fonte ativa em SOURCES')
    logging.info('Backend: %s | fontes: %s', API, ', '.join(s.name for s in active))
    while True:
        try:
            now = datetime.now(timezone.utc).timestamp()
            for search in call('GET', '/api/searches'):
                if is_due(search, now):
                    run_search(search, active)
        except RuntimeError as exc:
            logging.error('Falha ao consultar buscas: %s', exc)
        except Exception:
            logging.exception('Falha ao consultar buscas')
        time.sleep(POLL)


if __name__ == '__main__':
    main()
