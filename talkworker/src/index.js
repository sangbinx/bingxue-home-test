const VERSION = '1.0.0';
const TAG_WHITELIST = ['每日一诗', '同题诗', '格律探讨', '朗诵配图', '诗友问答', '随心聊'];
const BANNED_WORDS = ['代开发票', '博彩', '赌博', '色情', '加微信', '加我微信', '贷款', '办证', '刷单'];
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_AUDIO_BYTES = 12 * 1024 * 1024;
const PUBLIC_MEDIA_BASE = 'https://audio.bingxue2026.com';
const MEDIA_HOSTS = ['audio.bingxue2026.com', 'pub-1f89bdd823e748d3b468bb1566f0c2a5.r2.dev'];
const CLIENT_RE = /^[A-Za-z0-9_-]{8,80}$/;
const IMAGE_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const AUDIO_TYPES = { 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/x-m4a': 'm4a' };
const AUTH_WINDOW_MS = 10 * 60 * 1000;
const AUTH_MAX_FAILS = 8;
const REPORT_WINDOW_MS = 10 * 60 * 1000;
const REPORT_MAX_RECENT = 3;
const REPORT_MAX_DAILY = 20;

function corsHeaders(origin) {
  const h = {
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,X-Client-Id,X-Admin-Token',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (origin && originAllowed(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function originAllowed(origin) {
  if (!origin) return false;
  if (origin === 'https://test.bingxue2026.com' || origin === 'https://bingxue2026.com' || origin === 'https://old.bingxue2026.com') return true;
  if (/^https?:\/\/(?:localhost|127\.0\.0\.1|192\.168\.\d{1,3}\.\d{1,3})(?::\d+)?$/.test(origin)) return true;
  if (/^https:\/\/[a-z0-9-]+\.dsh-market\.com$/.test(origin)) return true;
  return false;
}

function out(data, status, origin) {
  const headers = Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, corsHeaders(origin));
  return new Response(JSON.stringify(data), { status: status || 200, headers: headers });
}

function nowIso() { return new Date().toISOString(); }

function cleanText(input, max) {
  let s = String(input == null ? '' : input);
  s = s.replace(/\u0000/g, '').replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  s = s.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  if (max && s.length > max) s = s.slice(0, max);
  return s;
}

function getClientId(req, data, url) {
  let id = '';
  if (data && data.client_id) id = String(data.client_id);
  else if (req.headers.get('X-Client-Id')) id = req.headers.get('X-Client-Id');
  else if (url && url.searchParams.get('client_id')) id = url.searchParams.get('client_id');
  id = id.trim();
  return CLIENT_RE.test(id) ? id : '';
}

function safeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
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


async function isAdmin(req, env) {
  const token = String(req.headers.get('X-Admin-Token') || '').trim();
  if (!token) return false;
  const stored = await getStoredPasswordHash(env);
  if (stored) return await verifyPasswordHash(token, stored);
  const secret = String(env.ADMIN_TOKEN || '').trim();
  return !!secret && safeEqual(token, secret);
}

async function changeAdminPassword(env, request, origin) {
  const data = await request.json().catch(function () { return null; });
  if (!data || typeof data !== 'object' || Array.isArray(data)) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const pwd = String(data.new_password == null ? '' : data.new_password).trim();
  if (pwd.length < 8 || pwd.length > 64) return out({ ok: false, error: '新口令长度需为 8–64 位' }, 400, origin);
  try {
    const hash = await makePasswordHash(pwd);
    await savePasswordHash(env, hash);
    return out({ ok: true, success: true }, 200, origin);
  } catch (e) {
    return out({ ok: false, error: '修改口令失败' }, 500, origin);
  }
}

function moderationStatus(text) {
  const s = String(text || '');
  if (/https?:\/\/|www\./i.test(s)) return 'pending';
  const low = s.toLowerCase();
  for (let i = 0; i < BANNED_WORDS.length; i++) {
    if (low.indexOf(BANNED_WORDS[i].toLowerCase()) >= 0) return 'pending';
  }
  return 'published';
}

function validPoemId(v) {
  const s = String(v == null ? '' : v).trim();
  if (!/^[1-9]\d{0,4}$/.test(s)) return '';
  const n = parseInt(s, 10);
  return n >= 1 && n <= 99999 ? s : '';
}

function validTags(input) {
  if (!Array.isArray(input)) return [];
  const outTags = [];
  for (let i = 0; i < input.length; i++) {
    const t = cleanText(input[i], 20);
    if (TAG_WHITELIST.indexOf(t) >= 0 && outTags.indexOf(t) < 0) outTags.push(t);
  }
  return outTags.slice(0, 3);
}

function validMediaUrl(u, folder) {
  if (typeof u !== 'string' || u.length > 500) return false;
  try {
    const parsed = new URL(u);
    if (parsed.protocol !== 'https:') return false;
    if (MEDIA_HOSTS.indexOf(parsed.hostname) < 0) return false;
    return parsed.pathname.indexOf('/talk/' + folder + '/') === 0 && parsed.pathname.length > ('/talk/' + folder + '/').length;
  } catch (e) { return false; }
}

function validImages(input) {
  if (input == null) return [];
  if (!Array.isArray(input)) return null;
  if (input.length > 9) return null;
  const outArr = [];
  for (let i = 0; i < input.length; i++) {
    if (!validMediaUrl(input[i], 'image')) return null;
    outArr.push(String(input[i]));
  }
  return outArr;
}

function parseRows(rows) {
  return (rows || []).map(function (row) {
    let images = [], tags = [];
    try { images = JSON.parse(row.images || '[]'); } catch (e) { images = []; }
    try { tags = JSON.parse(row.tags || '[]'); } catch (e) { tags = []; }
    return {
      id: row.id,
      client_id: row.client_id,
      nickname: row.nickname,
      kind: row.kind,
      poem_id: row.poem_id || '',
      poem_title: row.poem_title || '',
      title: row.title || '',
      content: row.content,
      images: Array.isArray(images) ? images : [],
      audio_url: row.audio_url || '',
      tags: Array.isArray(tags) ? tags : [],
      status: row.status,
      pinned: !!row.pinned,
      featured: !!row.featured,
      like_count: Number(row.like_count) || 0,
      comment_count: Number(row.comment_count) || 0,
      favorite_count: Number(row.favorite_count) || 0,
      report_count: Number(row.report_count) || 0,
      created_at: row.created_at,
      updated_at: row.updated_at,
      liked: !!row.liked,
      favorited: !!row.favorited,
      post_title: row.post_title || '',
      post_poem_title: row.post_poem_title || ''
    };
  });
}

async function ensureUser(env, clientId, nickname, ip) {
  const now = nowIso();
  await env.DB.prepare('INSERT INTO users (client_id, nickname, banned, created_at, last_seen) VALUES (?, ?, 0, ?, ?) ON CONFLICT(client_id) DO UPDATE SET nickname = excluded.nickname, last_seen = excluded.last_seen').bind(clientId, nickname, now, now).run();
  const row = await env.DB.prepare('SELECT banned FROM users WHERE client_id = ?').bind(clientId).first();
  return !(row && row.banned);
}

async function checkRate(env, clientId, ip, ctx) {
  const now = Date.now();
  const recentSince = new Date(now - 8000).toISOString();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM rates WHERE client_id = ? AND created_at > ?').bind(clientId, recentSince).first();
  if (recent && Number(recent.n) >= 2) return '操作太快了，请稍等几秒再试';
  const daySince = new Date(now - 86400000).toISOString();
  const daily = await env.DB.prepare('SELECT COUNT(*) AS n FROM rates WHERE client_id = ? AND created_at > ?').bind(clientId, daySince).first();
  if (daily && Number(daily.n) >= 100) return '今天的发言已经很多了，明天再来吧';
  const ts = new Date(now).toISOString();
  await env.DB.prepare('INSERT INTO rates (client_id, ip, action, created_at) VALUES (?, ?, ?, ?)').bind(clientId, ip || '', 'write', ts).run();
  if (ctx && ctx.waitUntil) {
    const old = new Date(now - 7 * 86400000).toISOString();
    ctx.waitUntil(env.DB.prepare('DELETE FROM rates WHERE created_at < ?').bind(old).run().catch(function () {}));
  }
  return '';
}

async function isAuthBlocked(env, ip) {
  if (!ip) return false;
  try {
    const since = new Date(Date.now() - AUTH_WINDOW_MS).toISOString();
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM rates WHERE action = 'admin_fail' AND ip = ? AND created_at > ?").bind(ip, since).first();
    return !!(row && Number(row.n) >= AUTH_MAX_FAILS);
  } catch (e) { return false; }
}

async function recordAuthFailure(env, ip, ctx) {
  if (!ip) return;
  const now = Date.now();
  try {
    await env.DB.prepare("INSERT INTO rates (client_id, ip, action, created_at) VALUES ('', ?, 'admin_fail', ?)").bind(ip, new Date(now).toISOString()).run();
    if (ctx && ctx.waitUntil) {
      const old = new Date(now - 7 * 86400000).toISOString();
      ctx.waitUntil(env.DB.prepare('DELETE FROM rates WHERE created_at < ?').bind(old).run().catch(function () {}));
    }
  } catch (e) {}
}

async function checkReportRate(env, clientId, ip, ctx) {
  const now = Date.now();
  const key = clientId || ('ip:' + (ip || 'unknown'));
  const recentSince = new Date(now - REPORT_WINDOW_MS).toISOString();
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM rates WHERE action = 'report' AND client_id = ? AND created_at > ?").bind(key, recentSince).first();
  if (recent && Number(recent.n) >= REPORT_MAX_RECENT) return '举报太频繁了，请稍后再试';
  const daySince = new Date(now - 86400000).toISOString();
  const daily = await env.DB.prepare("SELECT COUNT(*) AS n FROM rates WHERE action = 'report' AND client_id = ? AND created_at > ?").bind(key, daySince).first();
  if (daily && Number(daily.n) >= REPORT_MAX_DAILY) return '今天的举报次数已达上限';
  await env.DB.prepare("INSERT INTO rates (client_id, ip, action, created_at) VALUES (?, ?, 'report', ?)").bind(key, ip || '', new Date(now).toISOString()).run();
  if (ctx && ctx.waitUntil) {
    const old = new Date(now - 7 * 86400000).toISOString();
    ctx.waitUntil(env.DB.prepare('DELETE FROM rates WHERE created_at < ?').bind(old).run().catch(function () {}));
  }
  return '';
}

async function toggleLike(env, targetType, targetId, clientId) {
  const now = nowIso();
  const exists = await env.DB.prepare('SELECT 1 AS ok FROM likes WHERE target_type = ? AND target_id = ? AND client_id = ?').bind(targetType, targetId, clientId).first();
  let liked = false;
  if (exists) {
    const del = await env.DB.prepare('DELETE FROM likes WHERE target_type = ? AND target_id = ? AND client_id = ?').bind(targetType, targetId, clientId).run();
    if (del.meta && del.meta.changes > 0) {
      if (targetType === 'post') await env.DB.prepare('UPDATE posts SET like_count = MAX(like_count - 1, 0) WHERE id = ?').bind(targetId).run();
      else await env.DB.prepare('UPDATE comments SET like_count = MAX(like_count - 1, 0) WHERE id = ?').bind(targetId).run();
    }
    liked = false;
  } else {
    const ins = await env.DB.prepare('INSERT OR IGNORE INTO likes (target_type, target_id, client_id, created_at) VALUES (?, ?, ?, ?)').bind(targetType, targetId, clientId, now).run();
    if (ins.meta && ins.meta.changes > 0) {
      if (targetType === 'post') await env.DB.prepare('UPDATE posts SET like_count = like_count + 1 WHERE id = ?').bind(targetId).run();
      else await env.DB.prepare('UPDATE comments SET like_count = like_count + 1 WHERE id = ?').bind(targetId).run();
    }
    liked = true;
  }
  let count = 0;
  if (targetType === 'post') {
    const row = await env.DB.prepare('SELECT like_count FROM posts WHERE id = ?').bind(targetId).first();
    count = row ? Number(row.like_count) || 0 : 0;
  } else {
    const row = await env.DB.prepare('SELECT like_count FROM comments WHERE id = ?').bind(targetId).first();
    count = row ? Number(row.like_count) || 0 : 0;
  }
  return { liked: liked, count: count };
}

async function listComments(env, postId, clientId, includeHidden) {
  let sql = "SELECT c.*, CASE WHEN ? != '' AND EXISTS(SELECT 1 FROM likes l WHERE l.target_type = 'comment' AND l.target_id = c.id AND l.client_id = ?) THEN 1 ELSE 0 END AS liked FROM comments c WHERE c.post_id = ?";
  if (!includeHidden) sql += " AND c.status = 'published'";
  sql += ' ORDER BY c.id ASC LIMIT 300';
  const res = await env.DB.prepare(sql).bind(clientId || '', clientId || '', postId).all();
  return parseRows(res.results || []);
}

async function prefetchCommentPreviews(env, postRows, clientId) {
  if (!postRows.length) return;
  const ids = postRows.map(function (p) { return p.id; });
  const placeholders = ids.map(function () { return '?'; }).join(',');
  const sql = "SELECT c.*, CASE WHEN ? != '' AND EXISTS(SELECT 1 FROM likes l WHERE l.target_type = 'comment' AND l.target_id = c.id AND l.client_id = ?) THEN 1 ELSE 0 END AS liked FROM comments c WHERE c.post_id IN (" + placeholders + ") AND c.status = 'published' ORDER BY c.id ASC LIMIT 600";
  const res = await env.DB.prepare(sql).bind(clientId || '', clientId || '', ...ids).all();
  const map = {};
  parseRows(res.results || []).forEach(function (c) {
    if (!map[c.post_id]) map[c.post_id] = [];
    if (map[c.post_id].length < 2) map[c.post_id].push(c);
  });
  postRows.forEach(function (p) { p.comments_preview = map[p.id] || []; });
}

async function handlePostsList(env, url, req, origin) {
  const params = [];
  let where = "WHERE p.status = 'published'";
  const sort = url.searchParams.get('sort') || 'latest';
  const kind = url.searchParams.get('kind') || '';
  const poemId = validPoemId(url.searchParams.get('poem_id'));
  const tag = cleanText(url.searchParams.get('tag') || '', 20);
  let limit = parseInt(url.searchParams.get('limit') || '20', 10);
  let offset = parseInt(url.searchParams.get('offset') || '0', 10);
  if (!isFinite(limit) || limit < 1) limit = 20;
  if (limit > 50) limit = 50;
  if (!isFinite(offset) || offset < 0) offset = 0;
  if (kind === 'talk' || kind === 'poem' || kind === 'guestbook') {
    where += ' AND p.kind = ?';
    params.push(kind);
  }
  if (poemId) {
    where += ' AND p.poem_id = ?';
    params.push(poemId);
  }
  if (tag && tag.length <= 20) {
    where += ' AND EXISTS (SELECT 1 FROM json_each(p.tags) WHERE json_each.value = ?)';
    params.push(tag);
  }
  if (sort === 'featured') where += ' AND p.featured = 1';
  let order = 'ORDER BY p.pinned DESC, p.created_at DESC, p.id DESC';
  if (sort === 'hot') order = 'ORDER BY p.pinned DESC, (p.like_count * 3 + p.comment_count * 2 + p.favorite_count * 2) DESC, p.id DESC';
  if (sort === 'featured') order = 'ORDER BY p.created_at DESC, p.id DESC';
  const clientId = getClientId(req, null, url) || '';
  const countRes = await env.DB.prepare('SELECT COUNT(*) AS n FROM posts p ' + where).bind(...params).first();
  const total = countRes ? Number(countRes.n) || 0 : 0;
  const sql = "SELECT p.*, CASE WHEN ? != '' AND EXISTS(SELECT 1 FROM likes l WHERE l.target_type = 'post' AND l.target_id = p.id AND l.client_id = ?) THEN 1 ELSE 0 END AS liked, CASE WHEN ? != '' AND EXISTS(SELECT 1 FROM favorites f WHERE f.post_id = p.id AND f.client_id = ?) THEN 1 ELSE 0 END AS favorited FROM posts p " + where + ' ' + order + ' LIMIT ? OFFSET ?';
  const res = await env.DB.prepare(sql).bind(clientId, clientId, clientId, clientId, ...params, limit, offset).all();
  const items = parseRows(res.results || []);
  await prefetchCommentPreviews(env, items, clientId);
  return out({ ok: true, items: items, total: total, limit: limit, offset: offset, hasMore: offset + items.length < total }, 200, origin);
}

async function createPost(env, req, origin, ctx) {
  const data = await req.json().catch(function () { return null; });
  if (!data) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const clientId = getClientId(req, data);
  if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
  const nickname = cleanText(data.nickname, 20);
  if (!nickname) return out({ ok: false, error: '请填写昵称' }, 400, origin);
  const content = cleanText(data.content, 2000);
  if (!content) return out({ ok: false, error: '请输入内容' }, 400, origin);
  const title = cleanText(data.title || '', 80);
  const poemId = data.poem_id ? validPoemId(data.poem_id) : '';
  if (data.poem_id && !poemId) return out({ ok: false, error: '诗号格式不正确' }, 400, origin);
  const poemTitle = cleanText(data.poem_title || '', 80);
  let kind = 'talk';
  if (poemId) kind = 'poem';
  else if (data.kind === 'guestbook') kind = 'guestbook';
  const tags = validTags(data.tags);
  const images = validImages(data.images);
  if (images === null) return out({ ok: false, error: '图片地址不合法（最多9张）' }, 400, origin);
  let audioUrl = '';
  if (data.audio_url) {
    if (!validMediaUrl(data.audio_url, 'audio')) return out({ ok: false, error: '语音地址不合法' }, 400, origin);
    audioUrl = String(data.audio_url);
  }
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const allowed = await ensureUser(env, clientId, nickname, ip);
  if (!allowed) return out({ ok: false, error: '该访客已被暂时禁言' }, 403, origin);
  const rateMsg = await checkRate(env, clientId, ip, ctx);
  if (rateMsg) return out({ ok: false, error: rateMsg }, 429, origin);
  const status = moderationStatus(content + ' ' + title + ' ' + nickname);
  const now = nowIso();
  const res = await env.DB.prepare('INSERT INTO posts (client_id, nickname, kind, poem_id, poem_title, title, content, images, audio_url, tags, status, client_ip, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(clientId, nickname, kind, poemId || null, poemTitle || null, title || null, content, JSON.stringify(images), audioUrl || null, JSON.stringify(tags), status, ip, now, now).run();
  const id = res.meta && res.meta.last_row_id ? res.meta.last_row_id : null;
  const message = status === 'published' ? '已发布' : '已提交，审核后展示';
  return out({ ok: true, status: status, id: id, message: message }, 200, origin);
}

async function createComment(env, postId, req, origin, ctx) {
  const data = await req.json().catch(function () { return null; });
  if (!data) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const clientId = getClientId(req, data);
  if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
  const nickname = cleanText(data.nickname, 20);
  if (!nickname) return out({ ok: false, error: '请填写昵称' }, 400, origin);
  const content = cleanText(data.content, 800);
  if (!content) return out({ ok: false, error: '请输入评论内容' }, 400, origin);
  const post = await env.DB.prepare('SELECT id, status FROM posts WHERE id = ?').bind(postId).first();
  if (!post || post.status !== 'published') return out({ ok: false, error: '该内容不存在或正在审核' }, 404, origin);
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const allowed = await ensureUser(env, clientId, nickname, ip);
  if (!allowed) return out({ ok: false, error: '该访客已被暂时禁言' }, 403, origin);
  const rateMsg = await checkRate(env, clientId, ip, ctx);
  if (rateMsg) return out({ ok: false, error: rateMsg }, 429, origin);
  const status = moderationStatus(content + ' ' + nickname);
  const now = nowIso();
  const res = await env.DB.prepare('INSERT INTO comments (post_id, client_id, nickname, content, is_admin, status, client_ip, created_at, updated_at) VALUES (?, ?, ?, ?, 0, ?, ?, ?, ?)').bind(postId, clientId, nickname, content, status, ip, now, now).run();
  if (status === 'published') {
    await env.DB.prepare('UPDATE posts SET comment_count = comment_count + 1 WHERE id = ?').bind(postId).run();
  }
  const id = res.meta && res.meta.last_row_id ? res.meta.last_row_id : null;
  return out({ ok: true, id: id, status: status, message: status === 'published' ? '评论已发布' : '评论已提交，审核后展示' }, 200, origin);
}

async function createReport(env, req, origin, ctx) {
  const data = await req.json().catch(function () { return null; });
  if (!data) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const clientId = getClientId(req, data) || '';
  const targetType = data.target_type === 'comment' ? 'comment' : 'post';
  const targetId = parseInt(data.target_id, 10);
  if (!targetId || targetId < 1) return out({ ok: false, error: '举报对象不正确' }, 400, origin);
  const reason = cleanText(data.reason || '', 120);
  if (!reason) return out({ ok: false, error: '请填写举报原因' }, 400, origin);
  const table = targetType === 'post' ? 'posts' : 'comments';
  const target = await env.DB.prepare('SELECT id FROM ' + table + ' WHERE id = ?').bind(targetId).first();
  if (!target) return out({ ok: false, error: '举报对象不存在' }, 404, origin);
  if (clientId) {
    const dup = await env.DB.prepare("SELECT id FROM reports WHERE target_type = ? AND target_id = ? AND client_id = ? AND status = 'open' LIMIT 1").bind(targetType, targetId, clientId).first();
    if (dup) return out({ ok: true, message: '您已举报过该内容，我们已收到，感谢反馈' }, 200, origin);
  }
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const rateMsg = await checkReportRate(env, clientId, ip, ctx);
  if (rateMsg) return out({ ok: false, error: rateMsg }, 429, origin);
  const now = nowIso();
  await env.DB.prepare("INSERT INTO reports (target_type, target_id, client_id, reason, status, created_at) VALUES (?, ?, ?, ?, 'open', ?)").bind(targetType, targetId, clientId, reason, now).run();
  if (targetType === 'post') await env.DB.prepare('UPDATE posts SET report_count = report_count + 1 WHERE id = ?').bind(targetId).run();
  else await env.DB.prepare('UPDATE comments SET report_count = report_count + 1 WHERE id = ?').bind(targetId).run();
  return out({ ok: true, message: '已收到举报，感谢反馈' }, 200, origin);
}

function normalizeUploadType(kind, ct) {
  if (kind === 'image') {
    if (ct === 'image/jpg' || ct === 'image/pjpeg') return 'image/jpeg';
    return IMAGE_TYPES[ct] ? ct : '';
  }
  if (ct === 'audio/x-wav' || ct === 'audio/wave' || ct === 'audio/vnd.wave') return 'audio/wav';
  if (ct === 'audio/x-m4a' || ct === 'audio/m4a') return 'audio/mp4';
  if (ct === 'audio/mp3') return 'audio/mpeg';
  return AUDIO_TYPES[ct] ? ct : '';
}

function asciiAt(u8, start, str) {
  for (let i = 0; i < str.length; i++) {
    if (u8[start + i] !== str.charCodeAt(i)) return false;
  }
  return true;
}

function sniffImageType(u8) {
  if (!u8 || u8.length < 4) return null;
  if (u8[0] === 0xFF && u8[1] === 0xD8 && u8[2] === 0xFF) return { type: 'image/jpeg', ext: 'jpg' };
  if (u8.length >= 8 && u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47 && u8[4] === 0x0D && u8[5] === 0x0A && u8[6] === 0x1A && u8[7] === 0x0A) return { type: 'image/png', ext: 'png' };
  if (u8.length >= 6 && asciiAt(u8, 0, 'GIF8') && (u8[4] === 0x37 || u8[4] === 0x39) && u8[5] === 0x61) return { type: 'image/gif', ext: 'gif' };
  if (u8.length >= 12 && asciiAt(u8, 0, 'RIFF') && asciiAt(u8, 8, 'WEBP')) return { type: 'image/webp', ext: 'webp' };
  return null;
}

function sniffAudioType(u8) {
  if (!u8 || u8.length < 4) return null;
  if (u8.length >= 12 && asciiAt(u8, 0, 'RIFF') && asciiAt(u8, 8, 'WAVE')) return { type: 'audio/wav', ext: 'wav' };
  if (asciiAt(u8, 0, 'OggS')) return { type: 'audio/ogg', ext: 'ogg' };
  if (u8[0] === 0x1A && u8[1] === 0x45 && u8[2] === 0xDF && u8[3] === 0xA3) return { type: 'audio/webm', ext: 'webm' };
  if (u8.length >= 8 && asciiAt(u8, 4, 'ftyp')) return { type: 'audio/mp4', ext: 'm4a' };
  if (asciiAt(u8, 0, 'ID3')) return { type: 'audio/mpeg', ext: 'mp3' };
  if (u8.length >= 2 && u8[0] === 0xFF && (u8[1] & 0xE0) === 0xE0 && ((u8[1] >> 1) & 0x03) !== 0) return { type: 'audio/mpeg', ext: 'mp3' };
  return null;
}

async function handleUpload(env, req, url, origin, ctx) {
  const clientId = getClientId(req, null, url);
  if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const bannedRow = await env.DB.prepare('SELECT banned FROM users WHERE client_id = ?').bind(clientId).first();
  if (bannedRow && bannedRow.banned) return out({ ok: false, error: '该访客已被暂时禁言' }, 403, origin);
  const form = await req.formData().catch(function () { return null; });
  if (!form) return out({ ok: false, error: '请使用表单上传' }, 400, origin);
  const file = form.get('file');
  const kind = String(form.get('kind') || 'image');
  if (!file || typeof file === 'string') return out({ ok: false, error: '没有收到文件' }, 400, origin);
  const size = Number(file.size) || 0;
  const isImage = kind === 'image';
  if (!isImage && kind !== 'audio') return out({ ok: false, error: '上传类型不正确' }, 400, origin);
  const limit = isImage ? MAX_IMAGE_BYTES : MAX_AUDIO_BYTES;
  if (size > limit) return out({ ok: false, error: isImage ? '图片不能超过 8MB' : '语音不能超过 12MB' }, 413, origin);
  const declaredRaw = String(file.type || '').split(';')[0].trim().toLowerCase();
  const declared = normalizeUploadType(isImage ? 'image' : 'audio', declaredRaw);
  if (!declared) return out({ ok: false, error: isImage ? '仅支持 JPG / PNG / WebP / GIF 图片' : '不支持的语音格式' }, 400, origin);
  const bytes = await file.arrayBuffer();
  const u8 = new Uint8Array(bytes);
  if (u8.byteLength > limit) return out({ ok: false, error: isImage ? '图片不能超过 8MB' : '语音不能超过 12MB' }, 413, origin);
  const sniffed = isImage ? sniffImageType(u8) : sniffAudioType(u8);
  if (!sniffed) return out({ ok: false, error: isImage ? '图片内容无法识别或格式不受支持' : '语音内容无法识别或格式不受支持' }, 400, origin);
  if (sniffed.type !== declared) return out({ ok: false, error: isImage ? '图片内容与声明格式不一致' : '语音内容与声明格式不一致' }, 400, origin);
  const contentType = sniffed.type;
  const ext = sniffed.ext;
  const now = new Date();
  const yyyy = String(now.getUTCFullYear());
  const mm = ('0' + (now.getUTCMonth() + 1)).slice(-2);
  const folder = isImage ? 'image' : 'audio';
  const key = 'talk/' + folder + '/' + yyyy + '/' + mm + '/' + crypto.randomUUID() + '.' + ext;
  await env.MEDIA.put(key, bytes, { httpMetadata: { contentType: contentType, cacheControl: 'public, max-age=31536000, immutable' } });
  return out({ ok: true, url: PUBLIC_MEDIA_BASE + '/' + key, key: key, size: u8.byteLength }, 200, origin);
}

async function adminData(env, origin) {
  const [postsRes, commentsRes, reportsRes, usersRes] = await Promise.all([
    env.DB.prepare('SELECT p.* FROM posts p ORDER BY p.id DESC LIMIT 300').all(),
    env.DB.prepare('SELECT c.*, p.title AS post_title, p.poem_title AS post_poem_title FROM comments c LEFT JOIN posts p ON p.id = c.post_id ORDER BY c.id DESC LIMIT 300').all(),
    env.DB.prepare('SELECT * FROM reports ORDER BY id DESC LIMIT 200').all(),
    env.DB.prepare('SELECT * FROM users ORDER BY last_seen DESC LIMIT 200').all()
  ]);
  const posts = parseRows(postsRes.results || []);
  const comments = parseRows(commentsRes.results || []);
  const reports = (reportsRes.results || []).map(function (r) {
    return { id: r.id, target_type: r.target_type, target_id: r.target_id, client_id: r.client_id || '', reason: r.reason, status: r.status, created_at: r.created_at, resolved_at: r.resolved_at || '' };
  });
  const users = (usersRes.results || []).map(function (u) { return { client_id: u.client_id, nickname: u.nickname || '', banned: !!u.banned, created_at: u.created_at, last_seen: u.last_seen }; });
  const stats = {
    posts: posts.length,
    published: posts.filter(function (p) { return p.status === 'published'; }).length,
    pending: posts.filter(function (p) { return p.status === 'pending'; }).length,
    hidden: posts.filter(function (p) { return p.status === 'hidden' || p.status === 'deleted'; }).length,
    comments: comments.length,
    reports_open: reports.filter(function (r) { return r.status === 'open'; }).length,
    users: users.length,
    banned: users.filter(function (u) { return u.banned; }).length
  };
  return out({ ok: true, stats: stats, posts: posts, comments: comments, reports: reports, users: users }, 200, origin);
}

async function adminAction(env, req, origin) {
  const data = await req.json().catch(function () { return null; });
  if (!data) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const type = String(data.type || '');
  const action = String(data.action || '');
  const now = nowIso();
  if (type === 'post') {
    const id = parseInt(data.id, 10);
    if (!id) return out({ ok: false, error: '缺少帖子 ID' }, 400, origin);
    const row = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
    if (!row) return out({ ok: false, error: '帖子不存在' }, 404, origin);
    if (action === 'approve' || action === 'hide' || action === 'delete' || action === 'pending') {
      const status = action === 'approve' ? 'published' : (action === 'hide' ? 'hidden' : (action === 'pending' ? 'pending' : 'deleted'));
      await env.DB.prepare('UPDATE posts SET status = ?, updated_at = ? WHERE id = ?').bind(status, now, id).run();
    } else if (action === 'pin') await env.DB.prepare('UPDATE posts SET pinned = 1, updated_at = ? WHERE id = ?').bind(now, id).run();
    else if (action === 'unpin') await env.DB.prepare('UPDATE posts SET pinned = 0, updated_at = ? WHERE id = ?').bind(now, id).run();
    else if (action === 'feature') await env.DB.prepare('UPDATE posts SET featured = 1, updated_at = ? WHERE id = ?').bind(now, id).run();
    else if (action === 'unfeature') await env.DB.prepare('UPDATE posts SET featured = 0, updated_at = ? WHERE id = ?').bind(now, id).run();
    else return out({ ok: false, error: '未知操作' }, 400, origin);
    return out({ ok: true }, 200, origin);
  }
  if (type === 'comment') {
    const id = parseInt(data.id, 10);
    if (!id) return out({ ok: false, error: '缺少评论 ID' }, 400, origin);
    const row = await env.DB.prepare('SELECT * FROM comments WHERE id = ?').bind(id).first();
    if (!row) return out({ ok: false, error: '评论不存在' }, 404, origin);
    if (action === 'approve') {
      if (row.status !== 'published') {
        await env.DB.prepare('UPDATE posts SET comment_count = comment_count + 1 WHERE id = ?').bind(row.post_id).run();
      }
      await env.DB.prepare("UPDATE comments SET status = 'published', updated_at = ? WHERE id = ?").bind(now, id).run();
    } else if (action === 'hide' || action === 'delete' || action === 'pending') {
      if (row.status === 'published') {
        await env.DB.prepare('UPDATE posts SET comment_count = MAX(comment_count - 1, 0) WHERE id = ?').bind(row.post_id).run();
      }
      const status = action === 'hide' ? 'hidden' : (action === 'pending' ? 'pending' : 'deleted');
      await env.DB.prepare('UPDATE comments SET status = ?, updated_at = ? WHERE id = ?').bind(status, now, id).run();
    } else return out({ ok: false, error: '未知操作' }, 400, origin);
    return out({ ok: true }, 200, origin);
  }
  if (type === 'report') {
    const id = parseInt(data.id, 10);
    if (!id) return out({ ok: false, error: '缺少举报 ID' }, 400, origin);
    const status = action === 'resolve' ? 'resolved' : (action === 'dismiss' ? 'dismissed' : 'open');
    await env.DB.prepare('UPDATE reports SET status = ?, resolved_at = ? WHERE id = ?').bind(status, action === 'resolve' || action === 'dismiss' ? now : null, id).run();
    return out({ ok: true }, 200, origin);
  }
  if (type === 'user') {
    const clientId = String(data.client_id || '');
    if (!CLIENT_RE.test(clientId)) return out({ ok: false, error: '访客标识不正确' }, 400, origin);
    const banned = action === 'ban' ? 1 : 0;
    const res = await env.DB.prepare('UPDATE users SET banned = ? WHERE client_id = ?').bind(banned, clientId).run();
    if (!res.meta || res.meta.changes === 0) {
      await env.DB.prepare("INSERT OR IGNORE INTO users (client_id, nickname, banned, created_at, last_seen) VALUES (?, '', ?, ?, ?)").bind(clientId, banned, now, now).run();
    }
    return out({ ok: true }, 200, origin);
  }
  return out({ ok: false, error: '未知操作类型' }, 400, origin);
}

async function adminReply(env, req, origin) {
  const data = await req.json().catch(function () { return null; });
  if (!data) return out({ ok: false, error: '请求格式不正确' }, 400, origin);
  const postId = parseInt(data.post_id, 10);
  const content = cleanText(data.content, 800);
  if (!postId || !content) return out({ ok: false, error: '缺少帖子或内容' }, 400, origin);
  const post = await env.DB.prepare('SELECT id FROM posts WHERE id = ?').bind(postId).first();
  if (!post) return out({ ok: false, error: '帖子不存在' }, 404, origin);
  const now = nowIso();
  const nickname = cleanText(data.nickname || '冰雪', 20) || '冰雪';
  await env.DB.prepare("INSERT INTO comments (post_id, client_id, nickname, content, is_admin, status, created_at, updated_at) VALUES (?, 'admin', ?, ?, 1, 'published', ?, ?)").bind(postId, nickname, content, now, now).run();
  await env.DB.prepare('UPDATE posts SET comment_count = comment_count + 1 WHERE id = ?').bind(postId).run();
  return out({ ok: true }, 200, origin);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    try {
      // 按来源分流数据库：测试站/本地用测试库，生产站及无 Origin 默认用生产库
      if (env.DB_TEST) {
        let isTestOrigin = false;
        try {
          const o = new URL(origin);
          isTestOrigin = o.hostname === 'test.bingxue2026.com' || o.hostname === 'localhost' || o.hostname === '127.0.0.1' || /^192\.168\./.test(o.hostname) || o.hostname.endsWith('.dsh-market.com');
        } catch (e) {}
        if (isTestOrigin) env = Object.assign({}, env, { DB: env.DB_TEST });
      }
      if (path === '/api/health') return out({ ok: true, version: VERSION, now: nowIso() }, 200, origin);
      if (path === '/api/posts' && request.method === 'GET') return await handlePostsList(env, url, request, origin);
      if (path === '/api/posts' && request.method === 'POST') return await createPost(env, request, origin, ctx);
      let m = path.match(/^\/api\/posts\/(\d+)\/comments$/);
      if (m && request.method === 'GET') {
        const clientId = getClientId(request, null, url) || '';
        const comments = await listComments(env, parseInt(m[1], 10), clientId, false);
        return out({ ok: true, items: comments }, 200, origin);
      }
      if (m && request.method === 'POST') return await createComment(env, parseInt(m[1], 10), request, origin, ctx);
      m = path.match(/^\/api\/posts\/(\d+)\/like$/);
      if (m && request.method === 'POST') {
        const data = await request.json().catch(function () { return null; });
        const clientId = getClientId(request, data);
        if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
        const res = await toggleLike(env, 'post', parseInt(m[1], 10), clientId);
        return out({ ok: true, liked: res.liked, count: res.count }, 200, origin);
      }
      m = path.match(/^\/api\/posts\/(\d+)\/favorite$/);
      if (m && request.method === 'POST') {
        const data = await request.json().catch(function () { return null; });
        const clientId = getClientId(request, data);
        if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
        const postId = parseInt(m[1], 10);
        const now = nowIso();
        const exists = await env.DB.prepare('SELECT 1 AS ok FROM favorites WHERE post_id = ? AND client_id = ?').bind(postId, clientId).first();
        let favorited = false;
        if (exists) {
          const del = await env.DB.prepare('DELETE FROM favorites WHERE post_id = ? AND client_id = ?').bind(postId, clientId).run();
          if (del.meta && del.meta.changes > 0) await env.DB.prepare('UPDATE posts SET favorite_count = MAX(favorite_count - 1, 0) WHERE id = ?').bind(postId).run();
          favorited = false;
        } else {
          const ins = await env.DB.prepare('INSERT OR IGNORE INTO favorites (post_id, client_id, created_at) VALUES (?, ?, ?)').bind(postId, clientId, now).run();
          if (ins.meta && ins.meta.changes > 0) await env.DB.prepare('UPDATE posts SET favorite_count = favorite_count + 1 WHERE id = ?').bind(postId).run();
          favorited = true;
        }
        const row = await env.DB.prepare('SELECT favorite_count FROM posts WHERE id = ?').bind(postId).first();
        return out({ ok: true, favorited: favorited, count: row ? Number(row.favorite_count) || 0 : 0 }, 200, origin);
      }
      m = path.match(/^\/api\/comments\/(\d+)\/like$/);
      if (m && request.method === 'POST') {
        const data = await request.json().catch(function () { return null; });
        const clientId = getClientId(request, data);
        if (!clientId) return out({ ok: false, error: '缺少访客标识' }, 400, origin);
        const res = await toggleLike(env, 'comment', parseInt(m[1], 10), clientId);
        return out({ ok: true, liked: res.liked, count: res.count }, 200, origin);
      }
      if (path === '/api/reports' && request.method === 'POST') return await createReport(env, request, origin, ctx);
      if (path === '/api/upload' && request.method === 'POST') return await handleUpload(env, request, url, origin, ctx);
      if (path.startsWith('/api/admin/')) {
        const adminIp = request.headers.get('CF-Connecting-IP') || '';
        if (await isAuthBlocked(env, adminIp)) return out({ ok: false, error: '口令尝试次数过多，请稍后再试' }, 429, origin);
        if (!(await isAdmin(request, env))) {
          if (String(request.headers.get('X-Admin-Token') || '').trim()) await recordAuthFailure(env, adminIp, ctx);
          return out({ ok: false, error: '管理口令不正确' }, 401, origin);
        }
        if (path === '/api/admin/data' && request.method === 'GET') return await adminData(env, origin);
        if (path === '/api/admin/action' && request.method === 'POST') return await adminAction(env, request, origin);
        if (path === '/api/admin/reply' && request.method === 'POST') return await adminReply(env, request, origin);
        if (path === '/api/admin/password' && request.method === 'POST') return await changeAdminPassword(env, request, origin);
        return out({ ok: false, error: '管理接口不存在' }, 404, origin);
      }
      return out({ ok: false, error: '接口不存在' }, 404, origin);
    } catch (err) {
      return out({ ok: false, error: '服务器错误：' + (err && err.message ? err.message : String(err)) }, 500, origin);
    }
  }
};
