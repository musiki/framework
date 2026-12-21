import type { APIRoute } from 'astro';
import { postEthicsForumComment, resolvePortalViewer } from '../../../lib/instrumentos-portal/service.ts';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Iniciá sesión en Musiki para participar en el foro.' }), {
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

  const res = await postEthicsForumComment(
    {
      scopeType: body.scopeType,
      scopeSlug: body.scopeSlug,
      parentId: body.parentId,
      body: body.body,
    },
    viewer,
  );
  if (res.error) {
    return new Response(JSON.stringify({ error: res.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ ok: true, comment: res.comment }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
