import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchJobs } from '../js/api.js';

test('fetchJobs falls back to mock data when the remote API hangs', async () => {
  const originalFetch = global.fetch;
  global.fetch = () => new Promise(() => {});

  try {
    const result = await fetchJobs({ keyword: 'developer' });
    assert.ok(Array.isArray(result.jobs), 'expected jobs array');
    assert.ok(result.jobs.length > 0, 'expected fallback jobs');
  } finally {
    global.fetch = originalFetch;
  }
});
