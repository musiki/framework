import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getR2BucketName, getR2Client, getR2PublicObjectUrl } from '../../../lib/r2.ts';
import { resolvePortalViewer } from '../../../lib/instrumentos-portal/service.ts';
import { slugifyPortalSegment } from '../../../lib/instrumentos-portal/types.ts';

export const prerender = false;

const MAX_UPLOAD_BYTES = 120 * 1024 * 1024; // 120 MB (covers PDFs, hero clips, zips, images)

export const POST: APIRoute = async ({ request, locals }) => {
  const viewer = await resolvePortalViewer({
    session: (locals as unknown as { session?: { user?: { email?: string; name?: string; image?: string } } }).session,
    cookieHeader: request.headers.get('cookie'),
  });
  if (!viewer) {
    return new Response(JSON.stringify({ error: 'Iniciá sesión en Musiki para subir archivos.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new Response(JSON.stringify({ error: 'Multipart form inválido.' }), { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) {
    return new Response(JSON.stringify({ error: 'Seleccioná un archivo válido.' }), { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return new Response(JSON.stringify({ error: 'El archivo supera los 120 MB. Para videos largos usá un link de YouTube.' }), {
      status: 413,
    });
  }

  const courseId = String(form.get('courseId') || 'i2').toLowerCase() === 'i1' ? 'i1' : 'i2';
  const year = Math.max(2020, Math.min(2035, Number(form.get('year') || new Date().getFullYear()) || 2026));
  const extMatch = file.name.match(/(\.[a-zA-Z0-9]{1,8})$/);
  const ext = extMatch ? extMatch[1].toLowerCase() : '';
  const baseName = slugifyPortalSegment(file.name.replace(/\.[^.]+$/, '')) || 'asset';
  const shortId = crypto.randomBytes(4).toString('hex');
  const key = `instrumentos/${year}/${courseId}/${shortId}-${baseName}${ext}`;

  try {
    const client = getR2Client();
    const buffer = Buffer.from(await file.arrayBuffer());
    await client.send(
      new PutObjectCommand({
        Bucket: getR2BucketName(),
        Key: key,
        Body: buffer,
        ContentType: file.type || 'application/octet-stream',
      }),
    );
    const publicUrl = getR2PublicObjectUrl(key);
    return new Response(JSON.stringify({ ok: true, url: publicUrl, key, name: file.name, size: file.size }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error subiendo a R2';
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
