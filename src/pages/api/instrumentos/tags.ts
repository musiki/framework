import type { APIRoute } from 'astro';
import {
  attachEthicsTagToProject,
  createEthicsTag,
  listEthicsTags,
  resolvePortalViewer,
  updateEthicsTagDefinition,
} from '../../../lib/instrumentos-portal/service.ts';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  const tags = await listEthicsTags(viewer?.id ?? null);
  return new Response(JSON.stringify({ tags }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Iniciá sesión con tu cuenta de Musiki para proponer o asignar etiquetas.' }), {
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

  if (body.action === 'attach') {
    const res = await attachEthicsTagToProject(
      String(body.projectSlug || ''),
      {
        tagSlug: body.tagSlug,
        dimension: body.dimension,
        justification: body.justification,
      },
      viewer,
    );
    if (res.error) {
      return new Response(JSON.stringify({ error: res.error }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ ok: true, assignmentId: res.assignmentId }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const res = await createEthicsTag(
    {
      dimension: body.dimension,
      label: body.label,
      shortDef: body.shortDef,
      definitionMd: body.definitionMd,
      exampleText: body.exampleText,
      links: body.links,
    },
    viewer,
  );
  if (res.error) {
    return new Response(JSON.stringify({ error: res.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ ok: true, tag: res.tag }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Iniciá sesión en Musiki para editar definiciones.' }), {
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

  const res = await updateEthicsTagDefinition(
    String(body.slug || ''),
    {
      shortDef: body.shortDef,
      definitionMd: body.definitionMd,
      exampleText: body.exampleText,
      links: body.links,
      editNote: body.editNote,
    },
    viewer,
  );
  if (res.error) {
    return new Response(JSON.stringify({ error: res.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ ok: true, tag: res.tag }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
