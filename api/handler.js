import { createClient } from '@supabase/supabase-js';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import defaultRoadmap from '../src/roadmap-default.js';

const COOKIE_NAME = 'modai_admin';
const SESSION_SECONDS = 8 * 60 * 60;
const MAX_BODY_BYTES = 24 * 1024;

function response(payload, status = 200, extraHeaders = {}) {
  return Response.json(payload, {
    status,
    headers: {
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    }
  });
}

function isConfigured() {
  return Boolean(
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SECRET_KEY &&
    typeof process.env.ADMIN_PASSWORD === 'string' &&
    process.env.ADMIN_PASSWORD.length >= 24
  );
}

function getSupabase() {
  if (!isConfigured()) throw new Error('CONFIGURATION_REQUIRED');
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false
    }
  });
}

function originMatches(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host') || request.headers.get('x-forwarded-host');
  if (!origin || !host) return false;

  try {
    const incomingHost = host.split(',')[0].trim().toLowerCase();
    const originUrl = new URL(origin);
    return (originUrl.protocol === 'https:' || originUrl.hostname === 'localhost') &&
      originUrl.host.toLowerCase() === incomingHost;
  } catch {
    return false;
  }
}

async function readJson(request, maxBytes = MAX_BODY_BYTES) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return { ok: false, status: 415 };
  }
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(contentLength) && contentLength > maxBytes) return { ok: false, status: 413 };
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) return { ok: false, status: 413 };
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400 };
  }
}

function cleanText(value, maximum, allowEmpty = false) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if ((!allowEmpty && text.length === 0) || text.length > maximum) return null;
  return text;
}

function normalizeRoadmap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const launchDate = cleanText(value.launchDate, 80);
  if (!launchDate || !Array.isArray(value.categories) || value.categories.length < 1 || value.categories.length > 12) {
    return null;
  }

  const ids = new Set();
  const categories = [];
  for (const item of value.categories) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    const id = typeof item.id === 'string' ? item.id : '';
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id) || ids.has(id)) return null;
    if (!Number.isInteger(item.progress) || item.progress < 0 || item.progress > 100) return null;

    const title = cleanText(item.title, 80);
    const current = cleanText(item.current, 600, true);
    const next = cleanText(item.next, 600, true);
    if (title === null || current === null || next === null) return null;

    ids.add(id);
    categories.push({ id, title, progress: item.progress, current, next });
  }
  return { launchDate, categories };
}

function toPublicState(row) {
  if (!row) return defaultRoadmap;
  const normalized = normalizeRoadmap({ launchDate: row.launch_date, categories: row.categories });
  return normalized || defaultRoadmap;
}

async function readRoadmap() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) return defaultRoadmap;
  try {
    const { data, error } = await getSupabase()
      .from('modai_roadmap_state')
      .select('launch_date,categories')
      .eq('id', 1)
      .maybeSingle();
    if (error) return defaultRoadmap;
    return toPublicState(data);
  } catch {
    return defaultRoadmap;
  }
}

function adminPasswordKey() {
  return createHmac('sha256', process.env.ADMIN_PASSWORD)
    .update('modai-session-key-v1')
    .digest();
}

function passwordMatches(candidate) {
  const expected = createHash('sha256').update(process.env.ADMIN_PASSWORD, 'utf8').digest();
  const received = createHash('sha256').update(candidate, 'utf8').digest();
  return timingSafeEqual(expected, received);
}

function createSessionToken() {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  const payload = `${expires}.${randomBytes(18).toString('base64url')}`;
  const signature = createHmac('sha256', adminPasswordKey()).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function sessionIsValid(token) {
  if (!token || token.length > 300) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || !/^\d{13}$/.test(parts[0])) return false;
  const expires = Number(parts[0]);
  if (!Number.isSafeInteger(expires) || expires <= Date.now()) return false;

  const payload = `${parts[0]}.${parts[1]}`;
  const expected = createHmac('sha256', adminPasswordKey()).update(payload).digest();
  let received;
  try {
    received = Buffer.from(parts[2], 'base64url');
  } catch {
    return false;
  }
  return received.length === expected.length && timingSafeEqual(expected, received);
}

function readCookie(request, name) {
  const cookieHeader = request.headers.get('cookie') || '';
  for (const segment of cookieHeader.split(';')) {
    const [key, ...rest] = segment.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return '';
}

function authenticated(request) {
  return isConfigured() && sessionIsValid(readCookie(request, COOKIE_NAME));
}

function loginCookie(token) {
  return `${COOKIE_NAME}=${token}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=None`;
}

function clearCookie() {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=None`;
}

function clientHash(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = request.headers.get('x-real-ip') || (forwarded ? forwarded.split(',')[0].trim() : 'unknown');
  return createHmac('sha256', process.env.ADMIN_PASSWORD).update(ip).digest('hex');
}

async function recordAttempt(request, isSuccess) {
  const { data, error } = await getSupabase().rpc('modai_record_admin_login', {
    p_client_hash: clientHash(request),
    p_success: isSuccess
  });
  if (error) return null;
  return Array.isArray(data) ? data[0] : data;
}

async function handleLogin(request) {
  if (request.method !== 'POST') return response({ ok: false }, 405, { Allow: 'POST' });
  if (!originMatches(request)) return response({ ok: false }, 403);
  if (!isConfigured()) return response({ ok: false, message: 'Admin configuration required.' }, 503);

  const body = await readJson(request, 2048);
  if (!body.ok || !body.value || typeof body.value.password !== 'string' || body.value.password.length > 512) {
    return response({ ok: false }, body.status || 400);
  }

  try {
    const validPassword = passwordMatches(body.value.password);
    const rateLimit = await recordAttempt(request, validPassword);
    if (!rateLimit) return response({ ok: false, message: 'Admin configuration required.' }, 503);
    if (!rateLimit.allowed) return response({ ok: false }, 429, { 'Retry-After': String(rateLimit.retry_after_seconds || 900) });
    if (!validPassword) return response({ ok: false }, 401);

    return response({ ok: true }, 200, { 'Set-Cookie': loginCookie(createSessionToken()) });
  } catch {
    return response({ ok: false, message: 'Admin configuration required.' }, 503);
  }
}

async function handleRoadmap(request) {
  if (request.method === 'GET') {
    return response(await readRoadmap(), 200, { 'Cache-Control': 'no-store' });
  }
  if (request.method !== 'PUT') return response({ ok: false }, 405, { Allow: 'GET, PUT' });
  if (!originMatches(request)) return response({ ok: false }, 403);
  if (!authenticated(request)) return response({ ok: false }, 401);

  const body = await readJson(request);
  if (!body.ok) return response({ ok: false }, body.status);
  const state = normalizeRoadmap(body.value);
  if (!state) return response({ ok: false, message: 'Invalid roadmap data.' }, 400);

  try {
    const { error } = await getSupabase()
      .from('modai_roadmap_state')
      .upsert({
        id: 1,
        launch_date: state.launchDate,
        categories: state.categories,
        updated_at: new Date().toISOString()
      }, { onConflict: 'id' });
    if (error) return response({ ok: false }, 503);
    return response({ ok: true, roadmap: state });
  } catch {
    return response({ ok: false }, 503);
  }
}

async function handleSession(request) {
  if (request.method !== 'GET') return response({ ok: false }, 405, { Allow: 'GET' });
  if (!isConfigured()) return response({ ok: false, message: 'Admin configuration required.' }, 503);
  return authenticated(request) ? response({ ok: true }) : response({ ok: false }, 401);
}

function handleLogout(request) {
  if (request.method !== 'POST') return response({ ok: false }, 405, { Allow: 'POST' });
  if (!originMatches(request)) return response({ ok: false }, 403);
  return response({ ok: true }, 200, { 'Set-Cookie': clearCookie() });
}

export default {
  async fetch(request) {
    const route = new URL(request.url).searchParams.get('route');
    if (route === 'roadmap') return handleRoadmap(request);
    if (route === 'admin-login') return handleLogin(request);
    if (route === 'admin-session') return handleSession(request);
    if (route === 'admin-logout') return handleLogout(request);
    return response({ ok: false }, 404);
  }
};
