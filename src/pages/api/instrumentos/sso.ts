import type { APIRoute } from 'astro';
import {
  createInsHandoffTicket,
  createInsSessionCookieValue,
  INS_SSO_COOKIE,
  sanitizeRelativeReturnPath,
  verifyInsHandoffTicket,
} from '../../../lib/instrumentos-portal/sso.ts';

export const prerender = false;

/**
 * SSO bridge between `musiki.org.ar` and `instrumentos.musiki.org.ar`:
 * - On `instrumentos.*` (`?action=login&returnTo=/...`): redirects to `musiki.org.ar/api/instrumentos/sso?action=issue&origin=...&returnTo=...`
 * - On `musiki.org.ar` (`?action=issue`): ensures Auth.js session (redirects to `/login` if needed),
 *   mints a 90s HMAC ticket, and redirects back to `<origin>/api/instrumentos/sso?action=callback&ticket=...`
 * - On `instrumentos.*` (`?action=callback&ticket=...`): verifies ticket, sets HttpOnly `musiki_ins_sso` cookie, redirects to `returnTo`.
 * - `?action=logout`: clears `musiki_ins_sso` cookie and redirects to `returnTo`.
 */
export const GET: APIRoute = async ({ request, url, locals, redirect }) => {
  const action = String(url.searchParams.get('action') || 'login').trim();
  const returnTo = sanitizeRelativeReturnPath(url.searchParams.get('returnTo'));
  const isDev = url.hostname === 'localhost' || url.hostname.endsWith('.localhost') || url.hostname === '127.0.0.1';

  if (action === 'logout') {
    const clearCookie = `${INS_SSO_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isDev ? '' : '; Secure'}`;
    return new Response(null, {
      status: 302,
      headers: {
        'Set-Cookie': clearCookie,
        Location: returnTo,
      },
    });
  }

  if (action === 'callback') {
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

  if (action === 'issue') {
    const rawOrigin = String(url.searchParams.get('origin') || '').trim();
    let allowedOrigin = isDev ? `http://instrumentos.localhost:${url.port || '4321'}` : 'https://instrumentos.musiki.org.ar';
    try {
      const parsed = new URL(rawOrigin);
      const h = parsed.hostname.toLowerCase();
      if (
        h === 'instrumentos.musiki.org.ar' ||
        h === 'instrumentos-dev.musiki.org.ar' ||
        h === 'instrumentos.localhost' ||
        h === 'localhost'
      ) {
        allowedOrigin = parsed.origin;
      }
    } catch {
      // keep default allowedOrigin
    }

    const session = (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session;
    if (!session?.user?.email) {
      const selfPath = `${url.pathname}${url.search}`;
      return redirect(`/login?redirect=${encodeURIComponent(selfPath)}`, 302);
    }

    const ticket = createInsHandoffTicket(
      {
        email: session.user.email,
        name: session.user.name || '',
        image: session.user.image || '',
      },
      returnTo,
    );
    return redirect(`${allowedOrigin}/api/instrumentos/sso?action=callback&ticket=${encodeURIComponent(ticket)}`, 302);
  }

  // Default: `login` initiated on `instrumentos.musiki.org.ar`
  const musikiBase = isDev ? `http://localhost:${url.port || '4321'}` : 'https://musiki.org.ar';
  const issueUrl = `${musikiBase}/api/instrumentos/sso?action=issue&origin=${encodeURIComponent(url.origin)}&returnTo=${encodeURIComponent(returnTo)}`;
  return redirect(issueUrl, 302);
};
