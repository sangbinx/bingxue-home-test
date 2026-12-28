
// poem-edit-worker - 诗词编辑云端存储（安全版）
// 绑定 D1 数据库 (变量名: DB)；写入/删除需要 Authorization: Bearer <EDIT_TOKEN>

const ALLOWED_ORIGIN_SUFFIXES = ['bingxue2026.com'];
const AUTH_WINDOW_MS = 10 * 60 * 1000;
const AUTH_MAX_FAILS = 8;

function isAllowedOrigin(origin) {
  if (!origin) return false;
  try {
    const u = new URL(origin);
    const host = (u.hostname || '').toLowerCase();
    if (host === '127.0.0.1' || host === 'localhost') return true;
    for (const suffix of ALLOWED_ORIGIN_SUFFIXES) {
      if (host === suffix || host.endsWith('.' + suffix)) return true;
    }
  } catch (e) {}
  return false;
}

function baseHeaders(request, allowAnyOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };
  const origin = request.headers.get('Origin') || '';
  if (allowAnyOrigin) {
    headers['Access-Control-Allow-Origin'] = '*';
  } else if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
  }
  return headers;
}

function jsonResponse(data, status, request, allowAnyOrigin = false, extraHeaders = null) {
  const headers = baseHeaders(request, allowAnyOrigin);
  if (extraHeaders) Object.assign(headers, extraHeaders);
  return new Response(JSON.stringify(data), {
    status,
    headers,
  });
}

async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(str)));
  return new Uint8Array(buf);
}

function timingSafeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function bytesToB64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

function b64ToBytes(s) {
  const bin = atob(String(s || ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function pbkdf2Hash(password, saltBytes, iterations) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: saltBytes, iterations: iterations, hash: 'SHA-256' }, key, 256);
  return new Uint8Array(bits);
}

async function makePasswordHash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iterations = 100000;
  const hash = await pbkdf2Hash(password, salt, iterations);
  return 'pbkdf2_sha256$' + iterations + '$' + bytesToB64(salt) + '$' + bytesToB64(hash);
}

async function verifyPasswordHash(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2_sha256') return false;
  const iterations = parseInt(parts[1], 10);
  if (!iterations || iterations < 1000 || iterations > 300000) return false;
  let salt, expected;
  try {
    salt = b64ToBytes(parts[2]);
    expected = b64ToBytes(parts[3]);
  } catch (e) { return false; }
  const actual = await pbkdf2Hash(password, salt, iterations);
  return timingSafeEqual(actual, expected);
}

async function getStoredPasswordHash(env) {
  if (!env || !env.DB) return '';
  try {
    const row = await env.DB.prepare("SELECT value FROM admin_settings WHERE key = 'password_hash'").first();
    return row && row.value ? String(row.value) : '';
  } catch (e) { return ''; }
}

async function savePasswordHash(env, hash) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS admin_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL)').run();
  await env.DB.prepare("INSERT INTO admin_settings (key, value, updated_at) VALUES ('password_hash', ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at").bind(hash, new Date().toISOString()).run();
}


async function checkPassword(env, candidate) {
  const stored = await getStoredPasswordHash(env);
  if (stored) {
    const ok = await verifyPasswordHash(candidate, stored);
    return ok ? { ok: true } : { ok: false, status: 401, error: '编辑口令错误' };
  }
  const secret = env.EDIT_TOKEN;
  if (!secret || typeof secret !== 'string') {
    return { ok: false, status: 503, error: '编辑鉴权未配置，请联系管理员' };
  }
  const a = await sha256(candidate);
  const b = await sha256(secret.trim());
  return timingSafeEqual(a, b)
    ? { ok: true }
    : { ok: false, status: 401, error: '编辑口令错误' };
}

async function isAuthBlocked(env, ip) {
  if (!ip) return false;
  try {
    const since = new Date(Date.now() - AUTH_WINDOW_MS).toISOString();
    const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM auth_failures WHERE ip = ? AND created_at > ?').bind(ip, since).first();
    return !!(row && Number(row.n) >= AUTH_MAX_FAILS);
  } catch (e) { return false; }
}

async function recordAuthFailure(env, ip, ctx) {
  if (!ip) return;
  const now = Date.now();
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS auth_failures (id INTEGER PRIMARY KEY AUTOINCREMENT, ip TEXT NOT NULL, created_at TEXT NOT NULL)').run();
    await env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_auth_failures_ip_time ON auth_failures(ip, created_at)').run();
    await env.DB.prepare('INSERT INTO auth_failures (ip, created_at) VALUES (?, ?)').bind(ip, new Date(now).toISOString()).run();
    if (ctx && ctx.waitUntil) {
      const old = new Date(now - 7 * 86400000).toISOString();
      ctx.waitUntil(env.DB.prepare('DELETE FROM auth_failures WHERE created_at < ?').bind(old).run().catch(function () {}));
    }
  } catch (e) {}
}

async function authenticate(request, env, ctx) {
  const auth = request.headers.get('Authorization') || '';
  const m = /^Bearer\s+(.+)$/i.exec(auth.trim());
  if (!m) return { ok: false, status: 401, error: '缺少编辑口令' };
  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (await isAuthBlocked(env, ip)) return { ok: false, status: 429, error: '口令尝试次数过多，请稍后再试' };
  const res = await checkPassword(env, m[1].trim());
  if (!res.ok && res.status === 401) await recordAuthFailure(env, ip, ctx);
  return res;
}

async function changePassword(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch (e) {
    return jsonResponse({ error: '请求体不是合法 JSON' }, 400, request);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonResponse({ error: '请求体结构错误' }, 400, request);
  }
  const pwd = String(payload.new_password == null ? '' : payload.new_password).trim();
  if (pwd.length < 8 || pwd.length > 64) {
    return jsonResponse({ error: '新口令长度需为 8–64 位' }, 400, request);
  }
  try {
    const hash = await makePasswordHash(pwd);
    await savePasswordHash(env, hash);
    return jsonResponse({ ok: true, success: true }, 200, request);
  } catch (error) {
    console.error('change password failed', error);
    return jsonResponse({ error: '修改口令失败' }, 500, request);
  }
}

function normalizePoemId(value) {
  const s = String(value == null ? '' : value).trim();
  if (!/^\d{1,6}$/.test(s)) return null;
  const n = Number(s);
  if (!Number.isSafeInteger(n) || n < 1 || n > 999999) return null;
  return String(n);
}

function validateEditedBody(poemId, editedBody) {
  if (typeof editedBody !== 'string') return { error: 'edited_body 必须是 JSON 字符串' };
  if (editedBody.length > 20000) return { error: '正文数据过大（最多 20000 字符）' };
  let obj;
  try {
    obj = JSON.parse(editedBody);
  } catch (e) {
    return { error: 'edited_body 不是合法 JSON' };
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { error: 'edited_body 结构错误' };
  const title = obj.title;
  const date = obj.date;
  const body = obj.body;
  if (typeof title !== 'string' || typeof date !== 'string' || typeof body !== 'string') {
    return { error: 'title / date / body 必须是字符串' };
  }
  if (!title.trim()) return { error: '标题不能为空' };
  if (!body.trim()) return { error: '正文不能为空' };
  if (title.length > 200) return { error: '标题过长（最多 200 字符）' };
  if (date.length > 40) return { error: '日期过长（最多 40 字符）' };
  if (body.length > 12000) return { error: '正文过长（最多 12000 字符）' };
  return {
    cleaned: JSON.stringify({ title: title, date: date, body: body }),
  };
}

async function handleRequest(request, env, ctx) {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();
  const origin = request.headers.get('Origin') || '';

  if (method === 'OPTIONS') {
    const headers = {
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    if (origin && isAllowedOrigin(origin)) {
      headers['Access-Control-Allow-Origin'] = origin;
    } else if (!origin) {
      headers['Access-Control-Allow-Origin'] = '*';
    }
    return new Response(null, { status: 204, headers });
  }

  // 校验口令（前端用于立刻判断口令是否正确）
  if (method === 'GET' && url.pathname === '/auth') {
    const auth = await authenticate(request, env, ctx);
    if (!auth.ok) return jsonResponse({ ok: false, error: auth.error }, auth.status, request, false, auth.status === 429 ? { 'Retry-After': '600' } : null);
    return jsonResponse({ ok: true }, 200, request);
  }

  // 公开读取全部编辑记录（站点展示需要）
  if (method === 'GET' || method === 'HEAD') {
    try {
      const result = await env.DB.prepare(
        'SELECT poem_id, edited_body FROM edits ORDER BY updated_at DESC'
      ).all();
      return jsonResponse({ edits: (result && result.results) || [] }, 200, request, true);
    } catch (error) {
      console.error('GET edits failed', error);
      return jsonResponse({ error: '读取编辑记录失败' }, 500, request, true);
    }
  }

  if (method === 'POST' || method === 'DELETE') {
    if (origin && !isAllowedOrigin(origin)) {
      return jsonResponse({ error: '不允许的来源' }, 403, request);
    }
    const auth = await authenticate(request, env, ctx);
    if (!auth.ok) return jsonResponse({ error: auth.error }, auth.status, request, false, auth.status === 429 ? { 'Retry-After': '600' } : null);

    if (method === 'POST' && url.pathname === '/change-password') {
      return await changePassword(request, env);
    }

    if (url.pathname !== '/' && url.pathname !== '/edit') {
      return jsonResponse({ error: '接口不存在' }, 404, request);
    }

    if (method === 'POST') {
      let payload;
      try {
        payload = await request.json();
      } catch (e) {
        return jsonResponse({ error: '请求体不是合法 JSON' }, 400, request);
      }
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return jsonResponse({ error: '请求体结构错误' }, 400, request);
      }
      const pid = normalizePoemId(payload.poem_id);
      if (!pid) return jsonResponse({ error: 'poem_id 格式错误' }, 400, request);
      const checked = validateEditedBody(pid, payload.edited_body);
      if (checked.error) return jsonResponse({ error: checked.error }, 400, request);
      try {
        await env.DB.prepare(
          'INSERT OR REPLACE INTO edits (poem_id, edited_body, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)'
        ).bind(pid, checked.cleaned).run();
        return jsonResponse({ success: true, poem_id: pid }, 200, request);
      } catch (error) {
        console.error('POST edit failed', error);
        return jsonResponse({ error: '保存到云端失败' }, 500, request);
      }
    }

    // DELETE 只允许删除指定 poem_id 的记录（不再提供清空全部）
    let pidRaw = url.searchParams.get('poem_id');
    if (!pidRaw) {
      try {
        const body = await request.json();
        pidRaw = body && body.poem_id;
      } catch (e) {}
    }
    const pid = normalizePoemId(pidRaw);
    if (!pid) return jsonResponse({ error: '删除需要提供有效的 poem_id' }, 400, request);
    try {
      await env.DB.prepare('DELETE FROM edits WHERE poem_id = ?').bind(pid).run();
      return jsonResponse({ success: true, poem_id: pid }, 200, request);
    } catch (error) {
      console.error('DELETE edit failed', error);
      return jsonResponse({ error: '删除编辑记录失败' }, 500, request);
    }
  }

  return jsonResponse({ error: 'Method Not Allowed' }, 405, request);
}

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  },
};
