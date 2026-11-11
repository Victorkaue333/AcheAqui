"""Indeed via biblioteca JobSpy (python-jobspy), comportamento anterior preservado.
Docs: https://github.com/speedyapply/JobSpy (scrape_jobs: site_name, search_term, location, results_wanted,
hours_old, is_remote, country_indeed).
"""
from .base import HOURS_OLD, Source, iso, job


def parse(rows):
    out = []
    for row in rows:
        row = {k: None if isinstance(v, float) and v != v else v for k, v in row.items()}  # NaN do pandas
        item = job(title=row.get('title'), company=row.get('company'), url=row.get('job_url'), source='JOBSPY_INDEED',
                   description=row.get('description'), location=row.get('location'),
                   modality='REMOTE' if row.get('is_remote') else None,
                   seniority=row.get('job_level') if isinstance(row.get('job_level'), str) else None,
                   publishedAt=iso(row.get('date_posted')))
        if item:
            out.append(item)
    return out


class JobspyIndeed(Source):
    name = 'jobspy_indeed'
    job_source = 'JOBSPY_INDEED'

    def fetch(self, search, limit):
        from jobspy import scrape_jobs  # import tardio: as outras fontes não dependem do pandas/JobSpy
        kwargs = {'site_name': ['indeed'], 'search_term': search['query'], 'results_wanted': limit,
                  'hours_old': HOURS_OLD, 'country_indeed': 'Brazil'}
        if search.get('modality', 'REMOTE') == 'REMOTE':
            kwargs['is_remote'] = True
        if search.get('location'):
            kwargs['location'] = search['location']
        return parse(scrape_jobs(**kwargs).to_dict('records'))
