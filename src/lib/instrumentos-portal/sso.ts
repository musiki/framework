import crypto from 'node:crypto';

export const INS_SSO_COOKIE = 'musiki_ins_sso';
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 days for cookie, 90s for handoff ticket
const HANDOFF_TTL_SECONDS = 90;

export type InsSsoUser = {
  email: string;
  name: string;
  image?: string;
};

function getSecret(env: Record<string, string | undefined> = process.env): string {
  const metaSecret = (typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, string> }).env?.AUTH_SECRET) || '';
  return String(env.AUTH_SECRET || metaSecret || 'dev-musiki-ins-fallback-secret').trim();
}

function signPayload(data: Record<string, unknown>, secret: string): string {
  const body = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyPayload(token: string, secret: string, nowSec = Math.floor(Date.now() / 1000)): Record<string, unknown> | null {
  const raw = String(token || '').trim();
  const dot = raw.indexOf('.');
  if (dot <= 0) return null;
  const body = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  const expected = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Record<string, unknown>;
    if (typeof parsed.exp !== 'number' || parsed.exp < nowSec) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createInsHandoffTicket(
  user: InsSsoUser,
  returnTo = '/',
  env: Record<string, string | undefined> = process.env,
  nowSec = Math.floor(Date.now() / 1000),
): string {
  return signPayload(
    {
      kind: 'handoff',
      email: user.email.trim().toLowerCase(),
      name: user.name || '',
      image: user.image || '',
      returnTo: sanitizeRelativeReturnPath(returnTo),
      exp: nowSec + HANDOFF_TTL_SECONDS,
    },
    getSecret(env),
  );
}

export function verifyInsHandoffTicket(
  ticket: string,
  env: Record<string, string | undefined> = process.env,
  nowSec = Math.floor(Date.now() / 1000),
): { user: InsSsoUser; returnTo: string } | null {
  const payload = verifyPayload(ticket, getSecret(env), nowSec);
  if (!payload || payload.kind !== 'handoff' || typeof payload.email !== 'string' || !payload.email) return null;
  return {
    user: {
      email: payload.email,
      name: typeof payload.name === 'string' ? payload.name : '',
      image: typeof payload.image === 'string' ? payload.image : '',
    },
    returnTo: sanitizeRelativeReturnPath(typeof payload.returnTo === 'string' ? payload.returnTo : '/'),
  };
}

export function createInsSessionCookieValue(
  user: InsSsoUser,
  env: Record<string, string | undefined> = process.env,
  nowSec = Math.floor(Date.now() / 1000),
): string {
  return signPayload(
    {
      kind: 'ins-session',
      email: user.email.trim().toLowerCase(),
      name: user.name || '',
      image: user.image || '',
      exp: nowSec + TOKEN_TTL_SECONDS,
    },
    getSecret(env),
  );
}

export function readInsUserFromCookieHeader(
  cookieHeader: string | null | undefined,
  env: Record<string, string | undefined> = process.env,
  nowSec = Math.floor(Date.now() / 1000),
): InsSsoUser | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const name = part.slice(0, eq).trim();
    if (name !== INS_SSO_COOKIE) continue;
    const val = decodeURIComponent(part.slice(eq + 1).trim());
    const payload = verifyPayload(val, getSecret(env), nowSec);
    if (!payload || payload.kind !== 'ins-session' || typeof payload.email !== 'string' || !payload.email) {
      return null;
    }
    return {
      email: payload.email,
      name: typeof payload.name === 'string' ? payload.name : '',
      image: typeof payload.image === 'string' ? payload.image : '',
    };
  }
  return null;
}

export function sanitizeRelativeReturnPath(raw: string | null | undefined): string {
  const s = String(raw || '').trim();
  if (!s.startsWith('/') || s.startsWith('//') || s.includes('\\')) return '/';
  return s;
}
