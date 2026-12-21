import type { APIRoute } from 'astro';
import { castEthicsVote, resolvePortalViewer } from '../../../lib/instrumentos-portal/service.ts';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Iniciá sesión con tu cuenta de Musiki para votar.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'JSON inválido.' }), { status: 400 });
  }

  const result = await castEthicsVote(
    {
      targetType: body.targetType,
      targetId: body.targetId,
      value: body.value,
    },
    viewer,
  );
  if (result.error) {
    return new Response(JSON.stringify({ error: result.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ ok: true, stats: result.stats }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
