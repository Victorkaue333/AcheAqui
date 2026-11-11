"""Adzuna: API oficial com chave (ADZUNA_APP_ID + ADZUNA_APP_KEY; sem elas a fonte fica desligada).
Docs oficiais: https://developer.adzuna.com/docs/search e https://developer.adzuna.com/overview
Endpoint: GET https://api.adzuna.com/v1/api/jobs/{country}/search/{page}?app_id=&app_key=&what=&where=&results_per_page=
Campos: results[].{id, title, description, created, redirect_url, company.display_name, location.display_name,
salary_min, salary_max, contract_time}. Termos: https://developer.adzuna.com/docs/terms_of_service (citar "Adzuna").
"""
import os
from urllib.parse import urlencode
from .base import Source, http_json, iso, job, recent

# shortcut: país fixo "br"; a lista oficial de países não estava legível nas docs consultadas, confirmar ao ligar a fonte.
COUNTRY = 'br'


def _salary(row):
    low, high = row.get('salary_min'), row.get('salary_max')
    if not low and not high:
        return None
    return f"{low:.0f}–{high:.0f}" if low and high and low != high else f"{(low or high):.0f}"


def parse(payload):
    out = []
    for row in payload.get('results') or []:
        item = job(title=row.get('title'), company=(row.get('company') or {}).get('display_name'),
                   url=row.get('redirect_url'), source='ADZUNA', description=row.get('description'),
                   location=(row.get('location') or {}).get('display_name'), salary=_salary(row),
                   publishedAt=iso(row.get('created')), sourceId=row.get('id'))
        if item:
            out.append(item)
    return out


class Adzuna(Source):
    name = 'adzuna'
    job_source = 'ADZUNA'

    def secrets(self):
        return (os.environ.get('ADZUNA_APP_ID', ''), os.environ.get('ADZUNA_APP_KEY', ''))

    def enabled(self):
        return all(self.secrets())

    def fetch(self, search, limit):
        app_id, app_key = self.secrets()
        params = {'app_id': app_id, 'app_key': app_key, 'what': search['query'], 'results_per_page': limit,
                  'content-type': 'application/json'}
        if search.get('location'):
            params['where'] = search['location']
        payload = http_json(f'https://api.adzuna.com/v1/api/jobs/{COUNTRY}/search/1?{urlencode(params)}')
        return [j for j in parse(payload) if recent(j['publishedAt'])][:limit]
