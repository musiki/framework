import type { APIRoute } from 'astro';
import { instrumentsDir, loadPublicInstruments } from '../../../lib/instruments/catalogue.ts';
import { listPublishedProjects, projectRecordToPublicSoogInstrument } from '../../../lib/instrumentos-portal/service.ts';

export const prerender = false;

export const GET: APIRoute = async () => {
  const soogCorpus = loadPublicInstruments({ dir: instrumentsDir(), lang: 'es' }) ?? [];
  const portalProjects = await listPublishedProjects(null);
  const portalProjected = portalProjects.map(projectRecordToPublicSoogInstrument);

  return new Response(
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      instruments: [...portalProjected, ...soogCorpus],
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    },
  );
};
