import type { APIRoute } from 'astro';
import { isLoopbackOrigin, resolveRequestAuthOrigin } from '../../../lib/auth-origin.ts';
import {
  createInsHandoffTicket,
  createInsSessionCookieValue,
  INS_SSO_COOKIE,
  sanitizeRelativeReturnPath,
  verifyInsHandoffTicket,
} from '../../../lib/instrumentos-portal/sso.ts';

export const prerender = false;

type SsoStatePayload = {
  origin: string;
  returnTo: string;
};

function encodeSsoState(state: SsoStatePayload): string {
  return Buffer.from(JSON.stringify(state), 'utf8').toString('base64url');
}

function decodeSsoState(raw: string | null): SsoStatePayload | null {
  const clean = String(raw || '').trim();
  if (!clean) return null;
  try {
    const parsed = JSON.parse(Buffer.from(clean, 'base64url').toString('utf8')) as Record<string, unknown>;
    if (typeof parsed.origin !== 'string' || typeof parsed.returnTo !== 'string') return null;
    return {
      origin: parsed.origin,
      returnTo: sanitizeRelativeReturnPath(parsed.returnTo),
    };
  } catch {
    return null;
  }
}

function filterAllowedInsOrigin(candidateOrigin: string, isDev: boolean, devPort: string): string {
  const fallback = isDev ? `http://instrumentos.localhost:${devPort || '4321'}` : 'https://instrumentos.musiki.org.ar';
  try {
    const parsed = new URL(candidateOrigin);
    const h = parsed.hostname.toLowerCase();
    if (
      h === 'instrumentos.musiki.org.ar' ||
      h === 'instrumentos-dev.musiki.org.ar' ||
      (isDev && (h === 'instrumentos.localhost' || h === 'localhost'))
    ) {
      return parsed.origin;
    }
  } catch {
    // use fallback
  }
  return fallback;
}

/**
 * SSO bridge between `musiki.org.ar` (Logto) and `instrumentos.musiki.org.ar`:
 * 1. `GET https://instrumentos.musiki.org.ar/api/instrumentos/sso?op=login&returnTo=/...`
 *    -> redirects to `https://musiki.org.ar/api/instrumentos/sso?op=issue&s=<base64url>`
 * 2. On `musiki.org.ar`:
 *    - If not logged in -> redirects to `/login?provider=logto&redirect=...`, which immediately launches Musiki's Logto OIDC flow!
 *    - Once logged in -> mints a 90s HMAC ticket and redirects to `https://instrumentos.musiki.org.ar/api/instrumentos/sso?op=callback&ticket=...`
 * 3. On `instrumentos.musiki.org.ar` (`?op=callback&ticket=...`):
 *    - Verifies ticket, sets HttpOnly `musiki_ins_sso` cookie, and redirects to `returnTo`.
 * Note: uses `op=` (NOT `action=`) because Astro reserves `?action=` for Server Actions and returns 404 if unmatched.
 */
function decodeReturnPath(url: URL): string {
  const b64 = String(url.searchParams.get('r') || '').trim();
  if (b64) {
    try {
      const decoded = Buffer.from(b64, 'base64url').toString('utf8');
      return sanitizeRelativeReturnPath(decoded);
    } catch {
      // fall through
    }
  }
  return sanitizeRelativeReturnPath(url.searchParams.get('returnTo'));
}

export const GET: APIRoute = async ({ request, url, locals, redirect }) => {
  const op = String(url.searchParams.get('op') || 'login').trim();
  const requestOrigin = resolveRequestAuthOrigin(request);
  const isDev = isLoopbackOrigin(requestOrigin) || requestOrigin.includes('.localhost');
  const devPort = (() => {
    try {
      return new URL(requestOrigin).port || '4321';
    } catch {
      return '4321';
    }
  })();

  if (op === 'logout') {
    const returnTo = decodeReturnPath(url);
    const clearCookie = `${INS_SSO_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isDev ? '' : '; Secure'}`;
    return new Response(null, {
      status: 302,
      headers: {
        'Set-Cookie': clearCookie,
        Location: returnTo,
      },
    });
  }

  if (op === 'callback') {
    const ticket = String(url.searchParams.get('ticket') || '').trim();
    const verified = verifyInsHandoffTicket(ticket);
    if (!verified) {
      return redirect('/?sso_error=1', 302);
    }
    const cookieVal = encodeURIComponent(createInsSessionCookieValue(verified.user));
    const maxAge = 60 * 60 * 24 * 14;
    const cookie = `${INS_SSO_COOKIE}=${cookieVal}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isDev ? '' : '; Secure'}`;
    return new Response(null, {
      status: 302,
      headers: {
        'Set-Cookie': cookie,
        Location: verified.returnTo,
      },
    });
  }

  if (op === 'issue') {
    const decodedState = decodeSsoState(url.searchParams.get('s'));
    const rawOrigin = decodedState?.origin || String(url.searchParams.get('origin') || '');
    const returnTo = decodedState?.returnTo || sanitizeRelativeReturnPath(url.searchParams.get('returnTo'));
    const allowedOrigin = filterAllowedInsOrigin(rawOrigin, isDev, devPort);
    const stateToken = encodeSsoState({ origin: allowedOrigin, returnTo });

    const session = (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session;
    if (!session?.user?.email) {
      // Pass stateToken via `ins_sso=` (pure base64url, no `%2F` which Astro's Node adapter rejects with 404).
      return redirect(`/login?provider=logto&ins_sso=${stateToken}`, 302);
    }

    const ticket = createInsHandoffTicket(
      {
        email: session.user.email,
        name: session.user.name || '',
        image: session.user.image || '',
      },
      returnTo,
    );
    return redirect(`${allowedOrigin}/api/instrumentos/sso?op=callback&ticket=${encodeURIComponent(ticket)}`, 302);
  }

  // Default: `login` initiated on `instrumentos.musiki.org.ar`
  const returnTo = decodeReturnPath(url);
  const insOrigin = filterAllowedInsOrigin(requestOrigin, isDev, devPort);
  const stateToken = encodeSsoState({ origin: insOrigin, returnTo });
  const musikiBase = isDev ? `http://localhost:${devPort}` : 'https://musiki.org.ar';
  return redirect(`${musikiBase}/api/instrumentos/sso?op=issue&s=${stateToken}`, 302);
};
