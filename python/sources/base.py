"""Interface comum dos adaptadores de fonte (ADR-09: só meios documentados)."""
import json, time, unicodedata, re, urllib.request, urllib.error
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from urllib.parse import urlparse

# Genérico de propósito: sem nome, e-mail ou dado do usuário.
USER_AGENT = 'Mozilla/5.0 (compatible; AcheAqui-collector/1.0; self-hosted job search)'
HOURS_OLD = 72


class Source:
    """Cada fonte define name (SOURCES e SearchRun.source), job_source (Job.source) e fetch()."""
    name = ''
    job_source = ''

    def enabled(self):
        return True

    def secrets(self):
        """Valores que nunca podem aparecer em log ou em SearchRun.error."""
        return ()

    def fetch(self, search, limit):
        """search: dict de GET /api/searches. Retorna list[dict] no formato de /api/internal/ingest."""
        raise NotImplementedError

    def scrub(self, message):
        for secret in self.secrets():
            if secret:
                message = message.replace(secret, '***')
        return message


_cache = {}


def http_json(url, payload=None, ttl=0, timeout=30):
    """GET (ou POST JSON) com UA genérico. ttl>0 reaproveita a resposta GET para respeitar limites da fonte."""
    hit = _cache.get(url)
    if ttl and payload is None and hit and time.time() - hit[0] < ttl:
        return hit[1]
    data = json.dumps(payload).encode() if payload is not None else None
    headers = {'User-Agent': USER_AGENT, 'Accept': 'application/json'}
    if data is not None:
        headers['Content-Type'] = 'application/json'
    req = urllib.request.Request(url, data=data, headers=headers, method='POST' if data is not None else 'GET')
    host = urlparse(url).hostname
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = json.load(r)
    except urllib.error.HTTPError as exc:
        # Sem a URL na mensagem: ela pode carregar chave de API.
        raise RuntimeError(f'HTTP {exc.code} de {host}') from None
    except urllib.error.URLError as exc:
        raise RuntimeError(f'{host} inacessível: {exc.reason}') from None
    if ttl and payload is None:
        _cache[url] = (time.time(), body)
    return body


class _Text(HTMLParser):
    BLOCK = {'p', 'br', 'li', 'div', 'h1', 'h2', 'h3', 'h4', 'tr', 'ul', 'ol'}

    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)

    def handle_starttag(self, tag, attrs):
        if tag in self.BLOCK:
            self.parts.append('\n')


def html_to_text(html):
    parser = _Text()
    parser.feed(html or '')
    text = re.sub(r'[ \t\r\f\v]+', ' ', ''.join(parser.parts))
    return re.sub(r'\s*\n\s*', '\n', text).strip()


def normalize(text):
    text = unicodedata.normalize('NFD', text or '')
    text = ''.join(c for c in text if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+', ' ', text).strip()


def matches_query(query, *texts):
    """Todas as palavras da busca aparecem no texto (filtro local para fontes sem busca na API)."""
    haystack = f" {normalize(' '.join(t or '' for t in texts))} "
    return all(f' {w} ' in haystack for w in normalize(query).split())


def iso(value):
    """datetime/epoch/ISO -> ISO 8601 UTC com Z, ou None."""
    if value in (None, ''):
        return None
    try:
        if isinstance(value, (int, float)):
            dt = datetime.fromtimestamp(value, tz=timezone.utc)
        elif isinstance(value, datetime):
            dt = value
        else:
            dt = datetime.fromisoformat(str(value).replace('Z', '+00:00'))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    except (ValueError, OverflowError, OSError):
        return None


def recent(published, now=None, hours=HOURS_OLD):
    """Mantém o comportamento de hours_old: sem data conhecida, a vaga passa."""
    if not published:
        return True
    now = now or datetime.now(timezone.utc)
    return datetime.fromisoformat(published.replace('Z', '+00:00')) >= now - timedelta(hours=hours)


def text(value):
    value = '' if value is None else str(value).strip()
    return value or None


def job(title, company, url, source, description=None, location=None, modality=None, salary=None,
        seniority=None, publishedAt=None, sourceId=None):
    """Vaga no formato do ingest; None quando faltam título, empresa ou URL http(s)."""
    title, company, url = text(title), text(company), text(url)
    if not title or not company or not url or urlparse(url).scheme not in ('http', 'https'):
        return None
    return {'title': title[:300], 'company': company[:300], 'description': text(description) or 'Descrição não fornecida',
            'url': url, 'location': text(location), 'modality': modality, 'salary': text(salary),
            'seniority': text(seniority), 'publishedAt': publishedAt, 'source': source, 'sourceId': text(sourceId)}
