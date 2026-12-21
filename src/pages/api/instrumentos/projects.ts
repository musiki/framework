import type { APIRoute } from 'astro';
import {
  listPublishedProjects,
  resolvePortalViewer,
  saveInstrumentProjectSubmission,
} from '../../../lib/instrumentos-portal/service.ts';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  const projects = await listPublishedProjects(viewer?.id ?? null);
  return new Response(JSON.stringify({ projects }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'JSON inválido.' }), { status: 400 });
  }

  const courseId = String(body.courseId || 'i2').trim().toLowerCase() === 'i1' ? 'i1' : 'i2';
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
    courseId,
  });

  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Debés iniciar sesión en Musiki para guardar tu proyecto.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const res = await saveInstrumentProjectSubmission(body, viewer);
  if (res.error) {
    return new Response(JSON.stringify({ error: res.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, project: res.project }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
