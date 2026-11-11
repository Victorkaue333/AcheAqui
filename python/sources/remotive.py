"""Remotive: API pública de vagas remotas.
Docs oficiais: https://github.com/remotive-io/remote-jobs-api (destino de https://remotive.com/api-documentation)
Endpoint: GET https://remotive.com/api/remote-jobs?search=  (também category, company_name, limit).
Campos: id, url, title, company_name, job_type, publication_date, candidate_required_location, salary, description.
Regras: no máximo ~4 chamadas/dia, >2/min é bloqueado; citar a Remotive e linkar a vaga original (url).
"""
from urllib.parse import urlencode
from .base import Source, http_json, html_to_text, iso, job, recent

API = 'https://remotive.com/api/remote-jobs'
TTL = 6 * 3600  # "no máximo 4 vezes ao dia" por consulta


def parse(payload):
    out = []
    for row in payload.get('jobs') or []:
        item = job(title=row.get('title'), company=row.get('company_name'), url=row.get('url'), source='REMOTIVE',
                   description=html_to_text(row.get('description')), location=row.get('candidate_required_location'),
                   modality='REMOTE', salary=row.get('salary'), publishedAt=iso(row.get('publication_date')),
                   sourceId=row.get('id'))
        if item:
            out.append(item)
    return out


class Remotive(Source):
    name = 'remotive'
    job_source = 'REMOTIVE'

    def fetch(self, search, limit):
        # Só há filtro textual (search); senioridade e tecnologias não têm parâmetro documentado.
        payload = http_json(f"{API}?{urlencode({'search': search['query']})}", ttl=TTL)
        return [j for j in parse(payload) if recent(j['publishedAt'])][:limit]
