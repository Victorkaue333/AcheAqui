"""Jooble: REST API oficial com chave (JOOBLE_KEY; sem ela a fonte fica desligada).
Docs oficiais: https://jooblehelpcenter.freshdesk.com/en/support/solutions/articles/60001448238-rest-api-documentation
Endpoint: POST https://jooble.org/api/{api_key} com JSON {keywords, location, radius, salary, page, ResultOnPage, ...}.
Resposta: {totalCount, jobs[].{id, title, location, snippet, salary, source, type, link, company, updated}}.
Cada domínio de país exige a própria chave (chave de jooble.org só traz vagas dos EUA).
"""
import os
from .base import Source, html_to_text, http_json, iso, job, recent


def parse(payload):
    out = []
    for row in payload.get('jobs') or []:
        # snippet é só um trecho; a descrição completa fica no link.
        item = job(title=row.get('title'), company=row.get('company'), url=row.get('link'), source='JOOBLE',
                   description=html_to_text(row.get('snippet')), location=row.get('location'),
                   salary=row.get('salary'), publishedAt=iso(row.get('updated')), sourceId=row.get('id'))
        if item:
            out.append(item)
    return out


class Jooble(Source):
    name = 'jooble'
    job_source = 'JOOBLE'

    def secrets(self):
        return (os.environ.get('JOOBLE_KEY', ''),)

    def enabled(self):
        return all(self.secrets())

    def fetch(self, search, limit):
        body = {'keywords': search['query'], 'location': search.get('location') or '', 'page': 1, 'ResultOnPage': limit}
        payload = http_json(f'https://jooble.org/api/{self.secrets()[0]}', payload=body)
        return [j for j in parse(payload) if recent(j['publishedAt'])][:limit]
