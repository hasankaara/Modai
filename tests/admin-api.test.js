import assert from 'node:assert/strict';
import test, { after } from 'node:test';
import handler from '../api/handler.js';
import defaultRoadmap from '../src/roadmap-default.js';

const testPassword = 'unit-test-only-strong-passphrase-2026';
const originalFetch = globalThis.fetch;
let allowRateLimitedRequest = true;
let storedRow = {
  launch_date: defaultRoadmap.launchDate,
  categories: defaultRoadmap.categories
};

globalThis.fetch = async (input, init = {}) => {
  const requestUrl = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  const method = init.method || (input instanceof Request ? input.method : 'GET');

  if (requestUrl.pathname.endsWith('/rpc/modai_record_admin_login')) {
    return Response.json([{
      allowed: allowRateLimitedRequest,
      retry_after_seconds: allowRateLimitedRequest ? 0 : 900
    }]);
  }

  if (requestUrl.pathname.endsWith('/rest/v1/modai_roadmap_state')) {
    if (method === 'GET') return Response.json([storedRow]);
    if (method === 'POST') {
      const value = JSON.parse(init.body);
      storedRow = Array.isArray(value) ? value[0] : value;
      return new Response(null, { status: 204 });
    }
  }

  return Response.json({ message: 'Unexpected mocked Supabase request.' }, { status: 404 });
};

process.env.SUPABASE_URL = 'https://modai-test.supabase.co';
process.env.SUPABASE_SECRET_KEY = 'sb_secret_unit_test_placeholder';
process.env.ADMIN_PASSWORD = testPassword;

after(() => {
  globalThis.fetch = originalFetch;
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SECRET_KEY;
  delete process.env.ADMIN_PASSWORD;
});

function request(route, method = 'GET', value, cookie = '') {
  const headers = new Headers({
    origin: 'https://modai.test',
    host: 'modai.test',
    'x-forwarded-host': 'modai.test'
  });
  if (value !== undefined) headers.set('content-type', 'application/json');
  if (cookie) headers.set('cookie', cookie);

  return new Request(`https://modai.test/api/handler?route=${route}`, {
    method,
    headers,
    ...(value !== undefined ? { body: JSON.stringify(value) } : {})
  });
}

test('wrong password returns 401 and does not issue a session cookie', async () => {
  allowRateLimitedRequest = true;
  const response = await handler.fetch(request('admin-login', 'POST', { password: 'wrong-password' }));
  assert.equal(response.status, 401);
  assert.equal(response.headers.get('set-cookie'), null);
});

test('password login issues a secure HttpOnly session that authorizes roadmap updates', async () => {
  allowRateLimitedRequest = true;
  const login = await handler.fetch(request('admin-login', 'POST', { password: testPassword }));
  assert.equal(login.status, 200);
  const setCookie = login.headers.get('set-cookie');
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /Secure/);
  assert.match(setCookie, /SameSite=None/);
  const cookie = setCookie.split(';', 1)[0];

  const session = await handler.fetch(request('admin-session'));
  assert.equal(session.status, 401);
  const authenticatedSession = await handler.fetch(new Request('https://modai.test/api/handler?route=admin-session', {
    headers: { cookie }
  }));
  assert.equal(authenticatedSession.status, 200);

  const updated = {
    launchDate: 'Şubat 2027',
    categories: [{ id: 'windows', title: 'Windows desteği', progress: 87, current: 'Testte.', next: 'Kurulumu doğrula.' }]
  };
  const save = await handler.fetch(request('roadmap', 'PUT', updated, cookie));
  assert.equal(save.status, 200);
  assert.equal(storedRow.categories[0].progress, 87);
});

test('login lockout returns 429, and cross-origin login is rejected', async () => {
  allowRateLimitedRequest = false;
  const locked = await handler.fetch(request('admin-login', 'POST', { password: testPassword }));
  assert.equal(locked.status, 429);

  const crossOrigin = new Request('https://modai.test/api/handler?route=admin-login', {
    method: 'POST',
    headers: {
      origin: 'https://attacker.test',
      host: 'modai.test',
      'content-type': 'application/json'
    },
    body: JSON.stringify({ password: testPassword })
  });
  const rejected = await handler.fetch(crossOrigin);
  assert.equal(rejected.status, 403);
});
