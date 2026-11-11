import unittest
from datetime import datetime, timezone
from unittest import mock

import worker

NOW = datetime(2026, 11, 11, 12, 0, tzinfo=timezone.utc).timestamp()


def run(hours_ago, status='SUCCESS', source='remotive'):
    when = datetime.fromtimestamp(NOW - hours_ago * 3600, tz=timezone.utc).isoformat().replace('+00:00', '.000Z')
    return {'status': status, 'source': source, 'startedAt': when, 'finishedAt': when}


def search(runs=(), **extra):
    runs = list(runs)
    return {'id': 's1', 'query': 'python', 'enabled': True, 'intervalHours': 24, 'runRequestedAt': None,
            'runs': runs, 'lastRun': runs[0] if runs else None, **extra}


class DueCheckTests(unittest.TestCase):
    def test_never_ran(self):
        self.assertTrue(worker.is_due(search(), NOW))

    def test_recent_success_not_due(self):
        self.assertFalse(worker.is_due(search([run(2)]), NOW))

    def test_older_than_interval(self):
        self.assertTrue(worker.is_due(search([run(25)]), NOW))
        self.assertFalse(worker.is_due(search([run(25)], intervalHours=48), NOW))

    def test_run_requested(self):
        self.assertTrue(worker.is_due(search([run(0.1)], runRequestedAt='2026-11-11T11:59:00.000Z'), NOW))

    def test_disabled(self):
        self.assertFalse(worker.is_due(search(enabled=False, runRequestedAt='2026-11-11T11:59:00.000Z'), NOW))

    def test_no_success_retries_with_backoff(self):
        self.assertFalse(worker.is_due(search([run(0.1, 'FAILED')]), NOW))
        self.assertTrue(worker.is_due(search([run(0.5, 'FAILED')]), NOW))

    def test_one_source_failed_others_succeeded(self):
        self.assertFalse(worker.is_due(search([run(1, 'FAILED', 'arbeitnow'), run(1, 'SUCCESS', 'remotive')]), NOW))


class FakeSource:
    def __init__(self, name, jobs=None, error=None):
        self.name, self.jobs, self.error = name, jobs or [], error

    def fetch(self, search, limit):
        if self.error:
            raise RuntimeError(self.error)
        return self.jobs

    def scrub(self, message):
        return message.replace('KEY', '***')


class RunSearchTests(unittest.TestCase):
    def test_one_ingest_and_one_run_per_source(self):
        calls = []
        with mock.patch.object(worker, 'call', lambda m, p, b=None: calls.append((p, b)) or {'created': 1, 'duplicates': 0}):
            worker.run_search(search(), [FakeSource('remotive', [{'title': 't'}]), FakeSource('jooble', error='HTTP 403 KEY')])
        self.assertEqual([p for p, _ in calls], ['/api/internal/ingest', '/api/internal/runs', '/api/internal/runs'])
        self.assertEqual(calls[0][1]['source'], 'remotive')
        self.assertEqual(calls[1][1], {'searchId': 's1', 'source': 'remotive', 'status': 'SUCCESS', 'found': 1})
        self.assertEqual(calls[2][1]['status'], 'FAILED')
        self.assertEqual(calls[2][1]['source'], 'jooble')
        self.assertNotIn('KEY', calls[2][1]['error'])


if __name__ == '__main__':
    unittest.main()
