"""Arbeitnow: Job Board API pública, sem chave.
Docs oficiais: https://www.arbeitnow.com/blog/job-board-api
Endpoint: GET https://www.arbeitnow.com/api/job-board-api (?page=N; meta.info da resposta: 300 por página,
atualizado de hora em hora, ordenado por created_at). Campos: slug, company_name, title, description, remote,
url, tags, job_types, location, created_at (epoch). Termos: "free public API, please do not abuse".
A API não tem busca textual: query e modalidade são filtradas localmente.
"""
from .base import Source, http_json, html_to_text, iso, job, matches_query, recent

API = 'https://www.arbeitnow.com/api/job-board-api'
TTL = 3600  # a fonte atualiza de hora em hora; uma chamada serve todas as buscas


def parse(payload):
    out = []
    for row in payload.get('data') or []:
        item = job(title=row.get('title'), company=row.get('company_name'), url=row.get('url'), source='ARBEITNOW',
                   description=html_to_text(row.get('description')), location=row.get('location'),
                   modality='REMOTE' if row.get('remote') else None, publishedAt=iso(row.get('created_at')),
                   sourceId=row.get('slug'))
        if item:
            out.append((item, ' '.join(row.get('tags') or [])))
    return out


def select(parsed, search, limit):
    remote_only = search.get('modality', 'REMOTE') == 'REMOTE'
    return [j for j, tags in parsed
            if matches_query(search['query'], j['title'], tags, j['description'])
            and (not remote_only or j['modality'] == 'REMOTE') and recent(j['publishedAt'])][:limit]


class Arbeitnow(Source):
    name = 'arbeitnow'
    job_source = 'ARBEITNOW'

    def fetch(self, search, limit):
        return select(parse(http_json(API, ttl=TTL)), search, limit)
