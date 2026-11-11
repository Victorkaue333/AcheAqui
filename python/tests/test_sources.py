import json, os, unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest import mock

import sources
from sources import adzuna, arbeitnow, jobspy_indeed, jooble, remotive
from sources.base import iso, job, matches_query, normalize, recent

FIXTURES = Path(__file__).parent / 'fixtures'
REQUIRED = {'title', 'company', 'description', 'url', 'location', 'modality', 'salary', 'seniority', 'publishedAt', 'source', 'sourceId'}


def fixture(name):
    return json.loads((FIXTURES / name).read_text(encoding='utf-8'))


class ParserTests(unittest.TestCase):
    def check_shape(self, jobs):
        for j in jobs:
            self.assertEqual(set(j), REQUIRED)
            self.assertTrue(j['url'].startswith('https://'))
            self.assertNotIn('<', j['description'])

    def test_remotive_real_response(self):
        jobs = remotive.parse(fixture('remotive.json'))
        self.check_shape(jobs)
        self.assertEqual(len(jobs), 2)
        first = jobs[0]
        self.assertEqual((first['title'], first['company'], first['source'], first['modality']),
                         ('Inside Sales Contractor', 'Credit Wellness, LLC', 'REMOTIVE', 'REMOTE'))
        self.assertEqual(first['sourceId'], '2086540')
        self.assertEqual(first['publishedAt'], '2026-11-08T21:47:58Z')
        self.assertEqual(first['location'], 'Worldwide')
        self.assertIsNone(jobs[1]['salary'])  # "" vira None

    def test_arbeitnow_real_response_and_local_filter(self):
        parsed = arbeitnow.parse(fixture('arbeitnow.json'))
        jobs = [j for j, _ in parsed]
        self.check_shape(jobs)
        self.assertEqual([j['modality'] for j in jobs], ['REMOTE', None])
        self.assertEqual(jobs[0]['publishedAt'], iso(1794358831))
        now = datetime.fromtimestamp(1794368415, tz=timezone.utc)
        with mock.patch.object(arbeitnow, 'recent', lambda p: recent(p, now=now)):
            remote = arbeitnow.select(parsed, {'query': 'consultant', 'modality': 'REMOTE'}, 10)
            self.assertEqual(len(remote), 1)
            self.assertEqual(arbeitnow.select(parsed, {'query': 'account executive', 'modality': 'REMOTE'}, 10), [])
            self.assertEqual(len(arbeitnow.select(parsed, {'query': 'account executive', 'modality': 'ONSITE'}, 10)), 1)
            self.assertEqual(len(arbeitnow.select(parsed, {'query': 'sap', 'modality': 'HYBRID'}, 10)), 1)  # casa nas tags

    def test_jobspy_rows_with_nan(self):
        jobs = jobspy_indeed.parse(fixture('jobspy_indeed.json'))
        self.check_shape(jobs)
        self.assertEqual(len(jobs), 2)  # linha sem empresa (NaN) é descartada
        self.assertEqual(jobs[0]['modality'], 'REMOTE')
        self.assertEqual(jobs[0]['publishedAt'], '2026-11-10T00:00:00Z')
        self.assertEqual((jobs[1]['location'], jobs[1]['publishedAt'], jobs[1]['seniority']), (None, None, None))
        self.assertEqual(jobs[1]['description'], 'Descrição não fornecida')

    def test_adzuna_synthetic(self):
        [j] = adzuna.parse(fixture('adzuna.json'))
        self.check_shape([j])
        self.assertEqual((j['company'], j['location'], j['salary'], j['sourceId']), ('Initech', 'São Paulo, SP', '8000–12000', '4321'))

    def test_jooble_synthetic(self):
        [j] = jooble.parse(fixture('jooble.json'))
        self.check_shape([j])
        self.assertEqual(j['description'], '...trabalhar com React e TypeScript...')
        self.assertEqual(j['publishedAt'], '2026-11-10T08:30:00Z')


class HelperTests(unittest.TestCase):
    def test_normalize_and_query(self):
        self.assertEqual(normalize('  Desenvolvedor(a) SÊNIOR — Back-end '), 'desenvolvedor a senior back end')
        self.assertTrue(matches_query('Python Sênior', 'Senior developer', 'python, django'))
        self.assertFalse(matches_query('java', 'JavaScript developer'))

    def test_job_rejects_missing_fields(self):
        self.assertIsNone(job(title='x', company='', url='https://a.b', source='S'))
        self.assertIsNone(job(title='x', company='y', url='javascript:alert(1)', source='S'))

    def test_iso_handles_bad_values(self):
        self.assertIsNone(iso('não é data'))
        self.assertIsNone(iso(''))


class LoadTests(unittest.TestCase):
    def test_default_and_key_gating(self):
        with mock.patch.dict(os.environ, {}, clear=True):
            active, notes = sources.load(None)
            self.assertEqual([s.name for s in active], ['jobspy_indeed', 'remotive', 'arbeitnow'])
            active, notes = sources.load('remotive, adzuna,jooble,foo')
            self.assertEqual([s.name for s in active], ['remotive'])
            self.assertEqual(len(notes), 3)
        with mock.patch.dict(os.environ, {'JOOBLE_KEY': 'k', 'ADZUNA_APP_ID': 'i', 'ADZUNA_APP_KEY': 'k2'}, clear=True):
            active, _ = sources.load('adzuna,jooble')
            self.assertEqual([s.name for s in active], ['adzuna', 'jooble'])

    def test_scrub_hides_keys(self):
        with mock.patch.dict(os.environ, {'JOOBLE_KEY': 'segredo123'}):
            self.assertEqual(jooble.Jooble().scrub('falhou em /api/segredo123'), 'falhou em /api/***')


if __name__ == '__main__':
    unittest.main()
