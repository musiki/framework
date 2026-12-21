import test from 'node:test';
import assert from 'node:assert/strict';
import { decideTenantRequest } from '../tenant/request.ts';
import { isInternalInsPath, isRouteAllowed, mapInsPath } from '../tenant/routes.ts';
import { TENANTS } from '../tenant/tenants.ts';
import {
  buildInstrumentCanonicalYaml,
  buildInstrumentMarkdownNote,
  ETHICS_DIMENSIONS,
  extractYouTubeId,
  normalizeMoaieVector,
  slugifyPortalSegment,
} from './types.ts';
import { SEED_ETHICS_TAGS, SEED_PROJECTS } from './seed-data.ts';
import {
  createInsHandoffTicket,
  createInsSessionCookieValue,
  INS_SSO_COOKIE,
  readInsUserFromCookieHeader,
  verifyInsHandoffTicket,
} from './sso.ts';

test('instrumentos.musiki.org.ar tenant routing and internal mount isolation', () => {
  const home = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/' });
  assert.equal(home.tenant.id, 'instrumentos');
  assert.equal(home.action, 'next');
  assert.equal(home.rewrite, '/ins-app/');

  const instPage = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/citaralab' });
  assert.equal(instPage.action, 'next');
  assert.equal(instPage.rewrite, '/ins-app/i/citaralab');

  const trailing = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/reminiscencias/' });
  assert.equal(trailing.action, 'redirect');
  assert.equal(trailing.location, '/reminiscencias');

  const etica = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/etica/gamestrument' });
  assert.equal(etica.action, 'next');
  assert.equal(etica.rewrite, '/ins-app/etica/gamestrument');

  const moaie = decideTenantRequest({ host: 'instrumentos.localhost:4321', pathname: '/moaie' });
  assert.equal(moaie.tenant.id, 'instrumentos');
  assert.equal(moaie.rewrite, '/ins-app/moaie');

  // API passes without page rewrite
  const api = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/api/instrumentos/vote' });
  assert.equal(api.action, 'next');
  assert.equal(api.rewrite, undefined);

  // Musiki LMS pages are not exposed on instrumentos subdomain
  const cursos = decideTenantRequest({ host: 'instrumentos.musiki.org.ar', pathname: '/cursos' });
  assert.equal(cursos.action, 'not-found');

  // /ins-app/* is never directly reachable on any host
  for (const host of ['musiki.org.ar', 'instrumentos.musiki.org.ar', 'so.zztt.org', 'mm.zztt.org']) {
    const res = decideTenantRequest({ host, pathname: '/ins-app/etica' });
    assert.equal(res.action, 'not-found', host);
  }
  assert.equal(isInternalInsPath('/INS-APP/i/x'), true);
  assert.equal(mapInsPath('/etica/../../cursos'), null);
  assert.equal(isRouteAllowed(TENANTS.so, '/api/instrumentos/projects'), false);
});

test('seed projects (UNTREF i2 2015-2026) & Tresch-Dolan tags integrity', () => {
  assert.equal(SEED_PROJECTS.length, 7);
  const slugs = SEED_PROJECTS.map((p) => p.slug);
  assert.deepEqual(slugs, [
    'reminiscencias',
    'discofono',
    'citaralab',
    'tierra-y-agua',
    'noclip',
    'calinco',
    'con-los-ojos-bien-cerrados',
  ]);

  const tagBySlug = new Map(SEED_ETHICS_TAGS.map((t) => [t.slug, t]));
  for (const dim of ETHICS_DIMENSIONS) {
    assert.ok(SEED_ETHICS_TAGS.some((t) => t.dimension === dim), `missing seed tags for ${dim}`);
  }

  for (const p of SEED_PROJECTS) {
    assert.ok(p.heroImageUrl.startsWith('https://'));
    if (p.heroVideoUrl) assert.ok(p.heroVideoUrl.endsWith('.mp4'));
    assert.ok(p.obraVideoUrl.startsWith('https://'));
    if (p.coloquioVideoUrl) assert.ok(p.coloquioVideoUrl.startsWith('https://'));
    assert.equal(p.moaieVector.length, 5);
    for (const assign of p.tagAssignments) {
      assert.ok(tagBySlug.has(assign.slug), `unknown tag ${assign.slug} on ${p.slug}`);
    }
  }

  assert.equal(extractYouTubeId('https://youtu.be/inhW-9iC2x0?si=OeQhYwuhpZR_vqq3'), 'inhW-9iC2x0');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=wFqsqv713r0'), 'wFqsqv713r0');
  assert.equal(extractYouTubeId('https://youtu.be/Q8HQ07mjnEY'), 'Q8HQ07mjnEY');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=MOXhRQowslQ'), 'MOXhRQowslQ');
  assert.equal(extractYouTubeId('https://youtu.be/yFROjE982Ig'), 'yFROjE982Ig');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=fvaoCLL2P_Q'), 'fvaoCLL2P_Q');
  assert.equal(extractYouTubeId('https://youtu.be/wT0P8gFgsNQ'), 'wT0P8gFgsNQ');
  assert.equal(extractYouTubeId('https://youtu.be/CY0YGelW8-I'), 'CY0YGelW8-I');
  assert.equal(extractYouTubeId('https://youtu.be/mvy89-0JoNE'), 'mvy89-0JoNE');
});

test('MOAIE normalization and canonical YAML / Obsidian Markdown export', () => {
  assert.deepEqual(normalizeMoaieVector([8, 0.85, 10, -2, '0.5']), [0.8, 0.85, 1, 0, 0.5]);
  assert.equal(slugifyPortalSegment('Cítara-Lab (2026)!'), 'citara-lab-2026');

  const p = SEED_PROJECTS[2]; // CítaraLab
  const record = {
    id: 'test-id',
    ...p,
    memberUserIds: [],
    appliedTags: p.tagAssignments.map((a, idx) => ({
      assignmentId: `a-${idx}`,
      tagId: `t-${idx}`,
      slug: a.slug,
      label: a.slug,
      dimension: a.dimension,
      shortDef: 'def',
      justification: a.justification,
      addedBy: null,
      addedByName: 'G12',
      voteScore: 3,
      upvotes: 3,
      downvotes: 0,
      myVote: 0,
    })),
    extraYaml: {},
    teacherFeedback: '',
    score: null,
    createdBy: null,
    submittedAt: '2026-12-21T00:00:00.000Z',
    publishedAt: '2026-12-21T00:00:00.000Z',
    createdAt: '2026-12-21T00:00:00.000Z',
    updatedAt: '2026-12-21T00:00:00.000Z',
  };

  const yaml = buildInstrumentCanonicalYaml(record);
  assert.match(yaml, /id: citaralab/);
  assert.match(yaml, /coloquio_video: "https:\/\/youtu\.be\/Q8HQ07mjnEY"/);
  assert.match(yaml, /gamestrument/);
  assert.match(yaml, /vector: \[0\.82, 0\.9, 0\.94, 0\.96, 0\.88\]/);

  const md = buildInstrumentMarkdownNote(record);
  assert.ok(md.startsWith('---\n'));
  assert.match(md, /## Ética Instrumental \(Tresch & Dolan\)/);
  assert.match(md, /## Modelo MOAIE/);
});

test('SSO handoff ticket and cookie verification', () => {
  const env = { AUTH_SECRET: 'unit-test-secret-key-12345' };
  const ticket = createInsHandoffTicket({ email: 'Alumno@UNTREF.edu.ar', name: 'Amadeo Cuevas' }, '/citaralab#etica', env, 1000);
  const verified = verifyInsHandoffTicket(ticket, env, 1050);
  assert.ok(verified);
  assert.equal(verified.user.email, 'alumno@untref.edu.ar');
  assert.equal(verified.returnTo, '/citaralab#etica');

  // Expired ticket rejected
  assert.equal(verifyInsHandoffTicket(ticket, env, 1200), null);

  const cookieVal = createInsSessionCookieValue(verified.user, env, 1050);
  const fromCookie = readInsUserFromCookieHeader(`other=1; ${INS_SSO_COOKIE}=${encodeURIComponent(cookieVal)}`, env, 2000);
  assert.equal(fromCookie?.email, 'alumno@untref.edu.ar');
  assert.equal(fromCookie?.name, 'Amadeo Cuevas');
});
