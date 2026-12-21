import { query } from '../db/pool.ts';
import { ensureDbUserFromSession, getForumCourseAccess } from '../forum-server.ts';
import { isElevatedGlobalRole } from '../roles.ts';
import { getCourseAliases } from '../course-alias.ts';
import { ensureInstrumentosPortalSchemaAndSeed } from './schema.ts';
import { SEED_ETHICS_TAGS, SEED_PROJECTS } from './seed-data.ts';
import { readInsUserFromCookieHeader } from './sso.ts';
import {
  ETHICS_DIMENSIONS,
  isEthicsDimension,
  normalizeInterfaceProfile,
  normalizeMoaieVector,
  slugifyPortalSegment,
  type AppliedEthicsTag,
  type EthicsDimension,
  type EthicsForumCommentRecord,
  type EthicsProseMap,
  type EthicsTagRecord,
  type EthicsTagVersionRecord,
  type ExternalLinkItem,
  type GalleryMediaItem,
  type InstrumentProjectRecord,
  type ProjectStatus,
} from './types.ts';
import type { MoaieAxis, PublicInstrument } from '../instruments/projection.ts';

export type PortalViewer = {
  id: string;
  name: string;
  email: string;
  role: string;
  isTeacher: boolean;
};

export type CourseStudentOption = {
  id: string;
  name: string;
  email: string;
};

function toIso(val: unknown): string {
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'string' && val.trim()) return val.trim();
  return new Date().toISOString();
}

function toIsoOrNull(val: unknown): string | null {
  if (!val) return null;
  if (val instanceof Date) return val.toISOString();
  const s = String(val).trim();
  return s || null;
}

function asStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val.map((item) => String(item ?? '').trim()).filter(Boolean);
}

function asLinks(val: unknown): ExternalLinkItem[] {
  if (!Array.isArray(val)) return [];
  const out: ExternalLinkItem[] = [];
  for (const item of val) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const url = String(rec.url ?? '').trim();
    if (!url) continue;
    const label = String(rec.label ?? url).trim() || url;
    const rawKind = String(rec.kind ?? 'other');
    const kind = (['youtube', 'pdf', 'patch', 'repo', 'reference', 'other'] as const).includes(rawKind as ExternalLinkItem['kind'] & string)
      ? (rawKind as ExternalLinkItem['kind'])
      : 'other';
    out.push({ label, url, kind });
  }
  return out;
}

function asGallery(val: unknown): GalleryMediaItem[] {
  if (!Array.isArray(val)) return [];
  const out: GalleryMediaItem[] = [];
  for (const item of val) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const url = String(rec.url ?? '').trim();
    if (!url) continue;
    const type = rec.type === 'video' ? 'video' : 'image';
    const caption = String(rec.caption ?? '').trim();
    out.push({ url, type, ...(caption ? { caption } : {}) });
  }
  return out;
}

function asEthicsProse(val: unknown): EthicsProseMap {
  const rec = val && typeof val === 'object' && !Array.isArray(val) ? (val as Record<string, unknown>) : {};
  return {
    disposicion_material: String(rec.disposicion_material ?? '').trim(),
    modo_mediacion: String(rec.modo_mediacion ?? '').trim(),
    mapa_mediacion: String(rec.mapa_mediacion ?? '').trim(),
    teleologia: String(rec.teleologia ?? '').trim(),
  };
}

function asMoaieText(val: unknown): Record<MoaieAxis, string> {
  const rec = val && typeof val === 'object' && !Array.isArray(val) ? (val as Record<string, unknown>) : {};
  return {
    M: String(rec.M ?? '').trim(),
    O: String(rec.O ?? '').trim(),
    A: String(rec.A ?? '').trim(),
    I: String(rec.I ?? '').trim(),
    E: String(rec.E ?? '').trim(),
  };
}

export async function resolvePortalViewer(input: {
  session?: { user?: { email?: string | null; name?: string | null; image?: string | null } } | null;
  cookieHeader?: string | null;
  courseId?: string;
}): Promise<PortalViewer | null> {
  let sessionLike = input.session ?? null;
  if (!sessionLike?.user?.email && input.cookieHeader) {
    const ssoUser = readInsUserFromCookieHeader(input.cookieHeader);
    if (ssoUser?.email) {
      sessionLike = { user: { email: ssoUser.email, name: ssoUser.name, image: ssoUser.image } };
    }
  }
  if (!sessionLike?.user?.email) return null;

  try {
    const dbUser = await ensureDbUserFromSession(sessionLike as Parameters<typeof ensureDbUserFromSession>[0]);
    if (!dbUser) return null;
    let isTeacher = isElevatedGlobalRole(dbUser.role);
    if (!isTeacher) {
      const checkCourses = input.courseId ? [input.courseId] : ['i1', 'i2'];
      for (const cid of checkCourses) {
        try {
          const access = await getForumCourseAccess(dbUser, cid);
          if (access.isTeacher) {
            isTeacher = true;
            break;
          }
        } catch {
          // ignore offline
        }
      }
    }
    return {
      id: String(dbUser.id),
      name: String(dbUser.name || dbUser.email?.split('@')[0] || 'Participante'),
      email: String(dbUser.email || ''),
      role: String(dbUser.role || 'student'),
      isTeacher,
    };
  } catch {
    return null;
  }
}

// ── Offline fallback builders (if DB tunnel is unavailable in local dev) ───
function buildFallbackTags(): EthicsTagRecord[] {
  const counts = new Map<string, number>();
  for (const p of SEED_PROJECTS) {
    for (const a of p.tagAssignments) {
      counts.set(a.slug, (counts.get(a.slug) || 0) + 1);
    }
  }
  const now = new Date().toISOString();
  return SEED_ETHICS_TAGS.map((t, idx) => ({
    id: `seed-tag-${idx}`,
    slug: t.slug,
    dimension: t.dimension,
    label: t.label,
    shortDef: t.shortDef,
    definitionMd: t.definitionMd,
    exampleText: t.exampleText,
    links: t.links,
    obsidianPath: t.obsidianPath,
    isSeed: true,
    status: 'active',
    createdBy: null,
    createdByName: 'Cátedra Instrumento',
    createdAt: now,
    updatedAt: now,
    voteScore: 1,
    upvotes: 1,
    downvotes: 0,
    myVote: 0,
    instrumentCount: counts.get(t.slug) || 0,
  }));
}

function buildFallbackProjects(): InstrumentProjectRecord[] {
  const tagMap = new Map(SEED_ETHICS_TAGS.map((t, idx) => [t.slug, { ...t, id: `seed-tag-${idx}` }]));
  const now = new Date().toISOString();
  return SEED_PROJECTS.map((p, idx) => ({
    id: `seed-proj-${idx}`,
    slug: p.slug,
    title: p.title,
    workTitle: p.workTitle,
    aliases: p.aliases,
    synopsis: p.synopsis,
    description: p.description,
    courseId: p.courseId,
    year: p.year,
    cohortGroup: p.cohortGroup,
    family: p.family,
    sachsHornbostel: p.sachsHornbostel,
    teachers: p.teachers,
    memberUserIds: [],
    memberNames: p.memberNames,
    heroImageUrl: p.heroImageUrl,
    heroVideoUrl: p.heroVideoUrl,
    obraVideoUrl: p.obraVideoUrl,
    coloquioVideoUrl: p.coloquioVideoUrl,
    gallery: p.gallery,
    proyectoPdfUrl: p.proyectoPdfUrl,
    partituraPdfUrl: p.partituraPdfUrl,
    vlogUrl: p.vlogUrl,
    repoUrl: p.repoUrl,
    links: p.links,
    ethics: p.ethics,
    appliedTags: p.tagAssignments.flatMap((a, aIdx) => {
      const t = tagMap.get(a.slug);
      if (!t) return [];
      return [{
        assignmentId: `seed-assign-${idx}-${aIdx}`,
        tagId: t.id,
        slug: t.slug,
        label: t.label,
        dimension: a.dimension,
        shortDef: t.shortDef,
        justification: a.justification,
        addedBy: null,
        addedByName: p.cohortGroup,
        voteScore: 1,
        upvotes: 1,
        downvotes: 0,
        myVote: 0,
      }];
    }),
    moaieVector: p.moaieVector,
    moaieText: p.moaieText,
    moaieRecursive: p.moaieRecursive,
    interfaceProfile: p.interfaceProfile,
    acousticContent: p.acousticContent,
    aiAttribution: p.aiAttribution,
    extraYaml: {},
    featured: p.featured,
    status: p.status,
    teacherFeedback: '',
    score: null,
    createdBy: null,
    submittedAt: now,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  }));
}

type VoteStatsRow = {
  targetId: string;
  upvotes: number | string;
  downvotes: number | string;
  myVote: number | string | null;
};

async function fetchVoteMap(
  targetType: 'instrument_tag' | 'tag' | 'comment',
  targetIds: string[],
  viewerUserId: string | null,
): Promise<Map<string, { upvotes: number; downvotes: number; voteScore: number; myVote: -1 | 0 | 1 }>> {
  const map = new Map<string, { upvotes: number; downvotes: number; voteScore: number; myVote: -1 | 0 | 1 }>();
  if (targetIds.length === 0) return map;

  const res = await query<VoteStatsRow>(
    `SELECT
       "targetId"::text AS "targetId",
       COUNT(*) FILTER (WHERE "value" = 1) AS "upvotes",
       COUNT(*) FILTER (WHERE "value" = -1) AS "downvotes",
       MAX(CASE WHEN $3::uuid IS NOT NULL AND "userId" = $3::uuid THEN "value" ELSE NULL END) AS "myVote"
     FROM "EthicsVote"
     WHERE "targetType" = $1 AND "targetId" = ANY($2::uuid[])
     GROUP BY "targetId"`,
    [targetType, targetIds, viewerUserId],
  );

  for (const row of res.data ?? []) {
    const up = Number(row.upvotes || 0);
    const down = Number(row.downvotes || 0);
    const mv = Number(row.myVote || 0);
    map.set(String(row.targetId), {
      upvotes: up,
      downvotes: down,
      voteScore: up - down,
      myVote: mv === 1 ? 1 : mv === -1 ? -1 : 0,
    });
  }
  return map;
}

function hydrateProjectRow(
  row: Record<string, unknown>,
  appliedTags: AppliedEthicsTag[],
): InstrumentProjectRecord {
  const rawStatus = String(row.status || 'draft');
  const status: ProjectStatus =
    rawStatus === 'published' || rawStatus === 'submitted' || rawStatus === 'needs_changes'
      ? rawStatus
      : 'draft';

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title || ''),
    workTitle: String(row.workTitle || ''),
    aliases: asStringArray(row.aliases),
    synopsis: String(row.synopsis || ''),
    description: String(row.description || ''),
    courseId: String(row.courseId || 'i2'),
    year: Number(row.year || 2026),
    cohortGroup: String(row.cohortGroup || ''),
    family: String(row.family || ''),
    sachsHornbostel: String(row.sachsHornbostel || ''),
    teachers: asStringArray(row.teachers),
    memberUserIds: asStringArray(row.memberUserIds),
    memberNames: asStringArray(row.memberNames),
    heroImageUrl: String(row.heroImageUrl || ''),
    heroVideoUrl: String(row.heroVideoUrl || ''),
    obraVideoUrl: String(row.obraVideoUrl || ''),
    coloquioVideoUrl: String(row.coloquioVideoUrl || ''),
    gallery: asGallery(row.gallery),
    proyectoPdfUrl: String(row.proyectoPdfUrl || ''),
    partituraPdfUrl: String(row.partituraPdfUrl || ''),
    vlogUrl: String(row.vlogUrl || ''),
    repoUrl: String(row.repoUrl || ''),
    links: asLinks(row.links),
    ethics: asEthicsProse(row.ethics),
    appliedTags,
    moaieVector: normalizeMoaieVector(row.moaieVector),
    moaieText: asMoaieText(row.moaieText),
    moaieRecursive: Boolean(row.moaieRecursive),
    interfaceProfile: normalizeInterfaceProfile(row.interfaceProfile),
    acousticContent: String(row.acousticContent || ''),
    aiAttribution: String(row.aiAttribution || ''),
    extraYaml: row.extraYaml && typeof row.extraYaml === 'object' && !Array.isArray(row.extraYaml)
      ? (row.extraYaml as Record<string, unknown>)
      : {},
    featured: Boolean(row.featured),
    status,
    teacherFeedback: String(row.teacherFeedback || ''),
    score: row.score !== null && row.score !== undefined ? Number(row.score) : null,
    createdBy: row.createdBy ? String(row.createdBy) : null,
    submittedAt: toIsoOrNull(row.submittedAt),
    publishedAt: toIsoOrNull(row.publishedAt),
    createdAt: toIso(row.createdAt),
    updatedAt: toIso(row.updatedAt),
  };
}

async function loadAppliedTagsForProjects(
  projectIds: string[],
  viewerUserId: string | null,
): Promise<Map<string, AppliedEthicsTag[]>> {
  const result = new Map<string, AppliedEthicsTag[]>();
  if (projectIds.length === 0) return result;

  const res = await query<Record<string, unknown>>(
    `SELECT
       iet."id"::text AS "assignmentId",
       iet."instrumentId"::text AS "instrumentId",
       iet."tagId"::text AS "tagId",
       iet."dimension",
       iet."justification",
       iet."addedBy"::text AS "addedBy",
       iet."addedByName",
       et."slug",
       et."label",
       et."shortDef"
     FROM "InstrumentEthicsTag" iet
     JOIN "EthicsTag" et ON et."id" = iet."tagId"
     WHERE iet."instrumentId" = ANY($1::uuid[]) AND et."status" <> 'archived'`,
    [projectIds],
  );

  const rows = res.data ?? [];
  const assignmentIds = rows.map((r) => String(r.assignmentId));
  const voteMap = await fetchVoteMap('instrument_tag', assignmentIds, viewerUserId);

  for (const row of rows) {
    const instId = String(row.instrumentId);
    const aId = String(row.assignmentId);
    const votes = voteMap.get(aId) ?? { upvotes: 0, downvotes: 0, voteScore: 0, myVote: 0 as const };
    const dim = isEthicsDimension(row.dimension) ? row.dimension : 'modo_mediacion';
    const item: AppliedEthicsTag = {
      assignmentId: aId,
      tagId: String(row.tagId),
      slug: String(row.slug),
      label: String(row.label),
      dimension: dim,
      shortDef: String(row.shortDef || ''),
      justification: String(row.justification || ''),
      addedBy: row.addedBy ? String(row.addedBy) : null,
      addedByName: String(row.addedByName || ''),
      ...votes,
    };
    const arr = result.get(instId) ?? [];
    arr.push(item);
    result.set(instId, arr);
  }

  for (const arr of result.values()) {
    arr.sort((a, b) => b.voteScore - a.voteScore || a.label.localeCompare(b.label, 'es'));
  }
  return result;
}

export async function listPublishedProjects(viewerUserId: string | null = null): Promise<InstrumentProjectRecord[]> {
  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  if (!ok) return buildFallbackProjects();

  const res = await query<Record<string, unknown>>(
    `SELECT * FROM "InstrumentProject"
     WHERE "status" = 'published'
     ORDER BY "featured" DESC, "year" DESC, "cohortGroup" ASC, "title" ASC`,
  );
  if (res.error || !res.data) return buildFallbackProjects();

  const ids = res.data.map((r) => String(r.id));
  const tagsByProject = await loadAppliedTagsForProjects(ids, viewerUserId);
  return res.data.map((row) => hydrateProjectRow(row, tagsByProject.get(String(row.id)) ?? []));
}

export async function getProjectBySlug(
  slug: string,
  viewer: PortalViewer | null = null,
): Promise<{ project: InstrumentProjectRecord; comments: EthicsForumCommentRecord[] } | null> {
  const cleanSlug = slugifyPortalSegment(slug);
  if (!cleanSlug) return null;

  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  if (!ok) {
    const fallback = buildFallbackProjects().find((p) => p.slug === cleanSlug);
    return fallback ? { project: fallback, comments: [] } : null;
  }

  const res = await query<Record<string, unknown>>(
    `SELECT * FROM "InstrumentProject" WHERE "slug" = $1 LIMIT 1`,
    [cleanSlug],
  );
  const row = res.data?.[0];
  if (!row) return null;

  const isMember =
    viewer &&
    (String(row.createdBy || '') === viewer.id ||
      asStringArray(row.memberUserIds).includes(viewer.id) ||
      viewer.isTeacher);
  if (row.status !== 'published' && !isMember) {
    return null;
  }

  const projectId = String(row.id);
  const [tagsByProject, comments] = await Promise.all([
    loadAppliedTagsForProjects([projectId], viewer?.id ?? null),
    listEthicsForumComments('instrument', cleanSlug, viewer?.id ?? null),
  ]);

  return {
    project: hydrateProjectRow(row, tagsByProject.get(projectId) ?? []),
    comments,
  };
}

export async function listEthicsTags(
  viewerUserId: string | null = null,
  dimension?: EthicsDimension,
): Promise<EthicsTagRecord[]> {
  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  if (!ok) {
    const all = buildFallbackTags();
    return dimension ? all.filter((t) => t.dimension === dimension) : all;
  }

  const params: unknown[] = [];
  let whereClause = `WHERE et."status" <> 'archived'`;
  if (dimension) {
    params.push(dimension);
    whereClause += ` AND et."dimension" = $1`;
  }

  const res = await query<Record<string, unknown>>(
    `SELECT
       et.*,
       COUNT(DISTINCT CASE WHEN ip."status" = 'published' THEN iet."instrumentId" END) AS "instrumentCount"
     FROM "EthicsTag" et
     LEFT JOIN "InstrumentEthicsTag" iet ON iet."tagId" = et."id"
     LEFT JOIN "InstrumentProject" ip ON ip."id" = iet."instrumentId"
     ${whereClause}
     GROUP BY et."id"
     ORDER BY et."dimension" ASC, et."label" ASC`,
    params,
  );
  if (res.error || !res.data) {
    const all = buildFallbackTags();
    return dimension ? all.filter((t) => t.dimension === dimension) : all;
  }

  const tagIds = res.data.map((r) => String(r.id));
  const voteMap = await fetchVoteMap('tag', tagIds, viewerUserId);

  const out = res.data.map((row): EthicsTagRecord => {
    const id = String(row.id);
    const votes = voteMap.get(id) ?? { upvotes: 0, downvotes: 0, voteScore: 0, myVote: 0 as const };
    const dim = isEthicsDimension(row.dimension) ? row.dimension : 'modo_mediacion';
    return {
      id,
      slug: String(row.slug),
      dimension: dim,
      label: String(row.label),
      shortDef: String(row.shortDef || ''),
      definitionMd: String(row.definitionMd || ''),
      exampleText: String(row.exampleText || ''),
      links: asLinks(row.links),
      obsidianPath: row.obsidianPath ? String(row.obsidianPath) : null,
      isSeed: Boolean(row.isSeed),
      status: row.status === 'proposed' ? 'proposed' : 'active',
      createdBy: row.createdBy ? String(row.createdBy) : null,
      createdByName: String(row.createdByName || 'Comunidad Musiki'),
      createdAt: toIso(row.createdAt),
      updatedAt: toIso(row.updatedAt),
      ...votes,
      instrumentCount: Number(row.instrumentCount || 0),
    };
  });

  out.sort((a, b) => b.voteScore - a.voteScore || b.instrumentCount - a.instrumentCount || a.label.localeCompare(b.label, 'es'));
  return out;
}

export async function getEthicsTagDetail(
  slug: string,
  viewerUserId: string | null = null,
): Promise<{
  tag: EthicsTagRecord;
  versions: EthicsTagVersionRecord[];
  instruments: Array<InstrumentProjectRecord & { tagJustification: string; tagVoteScore: number; assignmentId: string; tagMyVote: -1 | 0 | 1 }>;
  comments: EthicsForumCommentRecord[];
} | null> {
  const cleanSlug = slugifyPortalSegment(slug);
  if (!cleanSlug) return null;

  const allTags = await listEthicsTags(viewerUserId);
  const tag = allTags.find((t) => t.slug === cleanSlug);
  if (!tag) return null;

  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  if (!ok) {
    const instruments = buildFallbackProjects()
      .filter((p) => p.appliedTags.some((a) => a.slug === cleanSlug))
      .map((p) => {
        const match = p.appliedTags.find((a) => a.slug === cleanSlug)!;
        return {
          ...p,
          tagJustification: match.justification,
          tagVoteScore: match.voteScore,
          assignmentId: match.assignmentId,
          tagMyVote: match.myVote,
        };
      });
    return { tag, versions: [], instruments, comments: [] };
  }

  const [versionsRes, projects, comments] = await Promise.all([
    query<Record<string, unknown>>(
      `SELECT * FROM "EthicsTagVersion" WHERE "tagId" = $1::uuid ORDER BY "createdAt" DESC LIMIT 30`,
      [tag.id],
    ),
    listPublishedProjects(viewerUserId),
    listEthicsForumComments('tag', cleanSlug, viewerUserId),
  ]);

  const versions: EthicsTagVersionRecord[] = (versionsRes.data ?? []).map((r) => ({
    id: String(r.id),
    tagId: String(r.tagId),
    shortDef: String(r.shortDef || ''),
    definitionMd: String(r.definitionMd || ''),
    exampleText: String(r.exampleText || ''),
    links: asLinks(r.links),
    editNote: String(r.editNote || ''),
    editedBy: r.editedBy ? String(r.editedBy) : null,
    editedByName: String(r.editedByName || 'Participante'),
    createdAt: toIso(r.createdAt),
  }));

  const instruments = projects
    .filter((p) => p.appliedTags.some((a) => a.slug === cleanSlug))
    .map((p) => {
      const match = p.appliedTags.find((a) => a.slug === cleanSlug)!;
      return {
        ...p,
        tagJustification: match.justification,
        tagVoteScore: match.voteScore,
        assignmentId: match.assignmentId,
        tagMyVote: match.myVote,
      };
    })
    .sort((a, b) => b.tagVoteScore - a.tagVoteScore || b.year - a.year);

  return { tag, versions, instruments, comments };
}

export async function listEthicsForumComments(
  scopeType: 'tag' | 'instrument',
  scopeSlug: string,
  viewerUserId: string | null = null,
): Promise<EthicsForumCommentRecord[]> {
  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  if (!ok) return [];

  const res = await query<Record<string, unknown>>(
    `SELECT * FROM "EthicsForumComment"
     WHERE "scopeType" = $1 AND "scopeSlug" = $2
     ORDER BY "createdAt" ASC`,
    [scopeType, scopeSlug],
  );
  const rows = res.data ?? [];
  const ids = rows.map((r) => String(r.id));
  const voteMap = await fetchVoteMap('comment', ids, viewerUserId);

  return rows.map((r) => {
    const id = String(r.id);
    const votes = voteMap.get(id) ?? { upvotes: 0, downvotes: 0, voteScore: 0, myVote: 0 as const };
    return {
      id,
      scopeType,
      scopeSlug,
      parentId: r.parentId ? String(r.parentId) : null,
      authorUserId: r.authorUserId ? String(r.authorUserId) : null,
      authorName: String(r.authorName || 'Participante'),
      body: String(r.body || ''),
      createdAt: toIso(r.createdAt),
      updatedAt: toIso(r.updatedAt),
      ...votes,
    };
  });
}

export async function createEthicsTag(
  input: {
    dimension: unknown;
    label: unknown;
    shortDef: unknown;
    definitionMd: unknown;
    exampleText: unknown;
    links: unknown;
  },
  viewer: PortalViewer,
): Promise<{ tag?: EthicsTagRecord; error?: string }> {
  if (!isEthicsDimension(input.dimension)) {
    return { error: 'Seleccioná una dimensión válida de la Ética Instrumental.' };
  }
  const label = String(input.label ?? '').trim();
  const slug = slugifyPortalSegment(label);
  if (label.length < 2 || !slug) {
    return { error: 'El nombre de la etiqueta debe tener al menos 2 caracteres.' };
  }
  const shortDef = String(input.shortDef ?? '').trim();
  if (shortDef.length < 15) {
    return { error: 'Explicá qué hace la categoría en una definición breve (mínimo 15 caracteres).' };
  }
  const definitionMd = String(input.definitionMd ?? '').trim() || shortDef;
  const exampleText = String(input.exampleText ?? '').trim();
  if (exampleText.length < 15) {
    return { error: 'Brindá un ejemplo concreto de instrumento o práctica (mínimo 15 caracteres).' };
  }
  const links = asLinks(input.links);
  if (links.length === 0) {
    return { error: 'Incluí al menos un link o referencia (obra, paper, video o documentación) para fundamentar la categoría.' };
  }

  await ensureInstrumentosPortalSchemaAndSeed();

  const existing = await query<{ id: string }>(`SELECT "id" FROM "EthicsTag" WHERE "slug" = $1 LIMIT 1`, [slug]);
  if (existing.data && existing.data.length > 0) {
    return { error: `Ya existe la etiqueta "${slug}". Podés usarla directamente o editar su definición en su página.` };
  }

  const ins = await query<{ id: string }>(
    `INSERT INTO "EthicsTag" (
       "slug", "dimension", "label", "shortDef", "definitionMd",
       "exampleText", "links", "isSeed", "status", "createdBy", "createdByName", "updatedBy"
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, false, 'active', $8::uuid, $9, $8::uuid)
     RETURNING "id"`,
    [slug, input.dimension, label, shortDef, definitionMd, exampleText, JSON.stringify(links), viewer.id, viewer.name],
  );
  if (ins.error || !ins.data?.[0]) {
    return { error: 'No se pudo guardar la etiqueta en la base de datos.' };
  }

  const tagId = String(ins.data[0].id);
  await Promise.all([
    query(
      `INSERT INTO "EthicsTagVersion" (
         "tagId", "shortDef", "definitionMd", "exampleText", "links", "editNote", "editedBy", "editedByName"
       )
       VALUES ($1::uuid, $2, $3, $4, $5::jsonb, 'Creación de categoría propuesta por estudiante/par', $6::uuid, $7)`,
      [tagId, shortDef, definitionMd, exampleText, JSON.stringify(links), viewer.id, viewer.name],
    ),
    query(
      `INSERT INTO "EthicsVote" ("targetType", "targetId", "userId", "value")
       VALUES ('tag', $1::uuid, $2::uuid, 1)
       ON CONFLICT ("targetType", "targetId", "userId") DO NOTHING`,
      [tagId, viewer.id],
    ),
  ]);

  const detail = await getEthicsTagDetail(slug, viewer.id);
  return { tag: detail?.tag };
}

export async function updateEthicsTagDefinition(
  slug: string,
  input: {
    shortDef: unknown;
    definitionMd: unknown;
    exampleText: unknown;
    links: unknown;
    editNote?: unknown;
  },
  viewer: PortalViewer,
): Promise<{ tag?: EthicsTagRecord; error?: string }> {
  const cleanSlug = slugifyPortalSegment(slug);
  const shortDef = String(input.shortDef ?? '').trim();
  const definitionMd = String(input.definitionMd ?? '').trim();
  const exampleText = String(input.exampleText ?? '').trim();
  const editNote = String(input.editNote ?? '').trim() || 'Actualización colaborativa de definición';
  const links = asLinks(input.links);

  if (shortDef.length < 15 || definitionMd.length < 20) {
    return { error: 'La definición sintética y el desarrollo deben ser claros y completos.' };
  }
  if (exampleText.length < 10) {
    return { error: 'Mantené al menos un ejemplo concreto en la etiqueta.' };
  }

  await ensureInstrumentosPortalSchemaAndSeed();

  const upd = await query<{ id: string }>(
    `UPDATE "EthicsTag"
     SET "shortDef" = $2,
         "definitionMd" = $3,
         "exampleText" = $4,
         "links" = $5::jsonb,
         "updatedBy" = $6::uuid,
         "updatedAt" = now()
     WHERE "slug" = $1
     RETURNING "id"`,
    [cleanSlug, shortDef, definitionMd, exampleText, JSON.stringify(links), viewer.id],
  );
  const tagId = upd.data?.[0]?.id;
  if (!tagId) return { error: 'No se encontró la etiqueta a editar.' };

  await query(
    `INSERT INTO "EthicsTagVersion" (
       "tagId", "shortDef", "definitionMd", "exampleText", "links", "editNote", "editedBy", "editedByName"
     )
     VALUES ($1::uuid, $2, $3, $4, $5::jsonb, $6, $7::uuid, $8)`,
    [tagId, shortDef, definitionMd, exampleText, JSON.stringify(links), editNote, viewer.id, viewer.name],
  );

  const detail = await getEthicsTagDetail(cleanSlug, viewer.id);
  return { tag: detail?.tag };
}

export async function attachEthicsTagToProject(
  projectSlug: string,
  input: { tagSlug: unknown; dimension?: unknown; justification?: unknown },
  viewer: PortalViewer,
): Promise<{ ok?: true; assignmentId?: string; error?: string }> {
  await ensureInstrumentosPortalSchemaAndSeed();

  const pSlug = slugifyPortalSegment(projectSlug);
  const tSlug = slugifyPortalSegment(String(input.tagSlug ?? ''));
  const justification = String(input.justification ?? '').trim().slice(0, 500);

  const [pRes, tRes] = await Promise.all([
    query<{ id: string }>(`SELECT "id" FROM "InstrumentProject" WHERE "slug" = $1 LIMIT 1`, [pSlug]),
    query<{ id: string; dimension: string }>(`SELECT "id", "dimension" FROM "EthicsTag" WHERE "slug" = $1 LIMIT 1`, [tSlug]),
  ]);

  const projectId = pRes.data?.[0]?.id;
  const tagRow = tRes.data?.[0];
  if (!projectId || !tagRow) return { error: 'Instrumento o etiqueta inexistente.' };

  const dim = isEthicsDimension(input.dimension) ? input.dimension : tagRow.dimension;
  const ins = await query<{ id: string }>(
    `INSERT INTO "InstrumentEthicsTag" ("instrumentId", "tagId", "dimension", "justification", "addedBy", "addedByName")
     VALUES ($1::uuid, $2::uuid, $3, $4, $5::uuid, $6)
     ON CONFLICT ("instrumentId", "tagId")
     DO UPDATE SET "justification" = CASE WHEN EXCLUDED."justification" <> '' THEN EXCLUDED."justification" ELSE "InstrumentEthicsTag"."justification" END
     RETURNING "id"`,
    [projectId, tagRow.id, dim, justification, viewer.id, viewer.name],
  );
  const assignmentId = ins.data?.[0]?.id;
  if (!assignmentId) return { error: 'No se pudo vincular la etiqueta.' };

  await query(
    `INSERT INTO "EthicsVote" ("targetType", "targetId", "userId", "value")
     VALUES ('instrument_tag', $1::uuid, $2::uuid, 1)
     ON CONFLICT ("targetType", "targetId", "userId") DO NOTHING`,
    [assignmentId, viewer.id],
  );

  return { ok: true, assignmentId: String(assignmentId) };
}

export async function castEthicsVote(
  input: { targetType: unknown; targetId: unknown; value: unknown },
  viewer: PortalViewer,
): Promise<{
  stats?: { upvotes: number; downvotes: number; voteScore: number; myVote: -1 | 0 | 1 };
  error?: string;
}> {
  const targetType = String(input.targetType ?? '');
  if (targetType !== 'instrument_tag' && targetType !== 'tag' && targetType !== 'comment') {
    return { error: 'Tipo de votación inválido.' };
  }
  const targetId = String(input.targetId ?? '').trim();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetId)) {
    return { error: 'Identificador de voto inválido (en modo semilla sin conexión no se persisten votos).' };
  }
  const numVal = Number(input.value);
  if (numVal !== -1 && numVal !== 0 && numVal !== 1) {
    return { error: 'Valor de voto inválido (-1, 0 o 1).' };
  }

  await ensureInstrumentosPortalSchemaAndSeed();

  if (numVal === 0) {
    await query(
      `DELETE FROM "EthicsVote" WHERE "targetType" = $1 AND "targetId" = $2::uuid AND "userId" = $3::uuid`,
      [targetType, targetId, viewer.id],
    );
  } else {
    await query(
      `INSERT INTO "EthicsVote" ("targetType", "targetId", "userId", "value", "updatedAt")
       VALUES ($1, $2::uuid, $3::uuid, $4, now())
       ON CONFLICT ("targetType", "targetId", "userId")
       DO UPDATE SET "value" = EXCLUDED."value", "updatedAt" = now()`,
      [targetType, targetId, viewer.id, numVal],
    );
  }

  const voteMap = await fetchVoteMap(targetType, [targetId], viewer.id);
  const stats = voteMap.get(targetId) ?? { upvotes: 0, downvotes: 0, voteScore: 0, myVote: 0 as const };
  return { stats };
}

export async function postEthicsForumComment(
  input: { scopeType: unknown; scopeSlug: unknown; parentId?: unknown; body: unknown },
  viewer: PortalViewer,
): Promise<{ comment?: EthicsForumCommentRecord; error?: string }> {
  const scopeType = input.scopeType === 'tag' ? 'tag' : input.scopeType === 'instrument' ? 'instrument' : null;
  if (!scopeType) return { error: 'Ámbito de foro inválido.' };
  const scopeSlug = slugifyPortalSegment(String(input.scopeSlug ?? ''));
  if (!scopeSlug) return { error: 'Página destino inválida.' };
  const body = String(input.body ?? '').trim();
  if (body.length < 3) return { error: 'El comentario está vacío.' };
  if (body.length > 6000) return { error: 'El comentario supera el máximo de 6000 caracteres.' };

  const rawParent = String(input.parentId ?? '').trim();
  const parentId = /^[0-9a-f-]{36}$/i.test(rawParent) ? rawParent : null;

  await ensureInstrumentosPortalSchemaAndSeed();

  const ins = await query<Record<string, unknown>>(
    `INSERT INTO "EthicsForumComment" ("scopeType", "scopeSlug", "parentId", "authorUserId", "authorName", "body")
     VALUES ($1, $2, $3::uuid, $4::uuid, $5, $6)
     RETURNING *`,
    [scopeType, scopeSlug, parentId, viewer.id, viewer.name, body],
  );
  const row = ins.data?.[0];
  if (!row) return { error: 'No se pudo publicar el comentario.' };

  const commentId = String(row.id);
  await query(
    `INSERT INTO "EthicsVote" ("targetType", "targetId", "userId", "value")
     VALUES ('comment', $1::uuid, $2::uuid, 1)
     ON CONFLICT ("targetType", "targetId", "userId") DO NOTHING`,
    [commentId, viewer.id],
  );

  return {
    comment: {
      id: commentId,
      scopeType,
      scopeSlug,
      parentId,
      authorUserId: viewer.id,
      authorName: viewer.name,
      body,
      createdAt: toIso(row.createdAt),
      updatedAt: toIso(row.updatedAt),
      voteScore: 1,
      upvotes: 1,
      downvotes: 0,
      myVote: 1,
    },
  };
}

// ── Course Data Entry Workspace (cursos/i1/Proyecto & cursos/i2/Proyecto) ──
export async function getCourseStudentsForProjectPicker(courseId: string): Promise<CourseStudentOption[]> {
  try {
    const aliases = await getCourseAliases(courseId);
    const courseIds = aliases.length > 0 ? aliases : [courseId];
    const res = await query<{ id: string; name: string | null; email: string | null }>(
      `SELECT DISTINCT ON (u."id")
         u."id"::text AS "id",
         u."name",
         u."email"
       FROM "Enrollment" e
       JOIN "User" u ON u."id" = e."userId"
       WHERE e."courseId" = ANY($1)
       ORDER BY u."id", u."name" ASC`,
      [courseIds],
    );
    const list = (res.data ?? []).map((r) => ({
      id: String(r.id),
      name: String(r.name || r.email?.split('@')[0] || 'Estudiante').trim(),
      email: String(r.email || '').trim(),
    }));
    list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    return list;
  } catch {
    return [];
  }
}

export async function getCourseProjectWorkspaceState(
  courseId: string,
  viewer: PortalViewer,
): Promise<{
  courseId: string;
  viewer: PortalViewer;
  students: CourseStudentOption[];
  tags: EthicsTagRecord[];
  myProjects: InstrumentProjectRecord[];
  allCourseProjects: InstrumentProjectRecord[];
}> {
  const ok = await ensureInstrumentosPortalSchemaAndSeed();
  const [students, tags] = await Promise.all([
    getCourseStudentsForProjectPicker(courseId),
    listEthicsTags(viewer.id),
  ]);

  if (!ok) {
    const fallback = buildFallbackProjects().filter((p) => p.courseId === courseId);
    return {
      courseId,
      viewer,
      students,
      tags,
      myProjects: [],
      allCourseProjects: viewer.isTeacher ? fallback : [],
    };
  }

  const res = await query<Record<string, unknown>>(
    `SELECT * FROM "InstrumentProject"
     WHERE "courseId" = $1
     ORDER BY "updatedAt" DESC`,
    [courseId],
  );
  const rows = res.data ?? [];
  const ids = rows.map((r) => String(r.id));
  const tagsByProject = await loadAppliedTagsForProjects(ids, viewer.id);
  const hydrated = rows.map((r) => hydrateProjectRow(r, tagsByProject.get(String(r.id)) ?? []));

  const myProjects = hydrated.filter(
    (p) => p.createdBy === viewer.id || p.memberUserIds.includes(viewer.id),
  );

  return {
    courseId,
    viewer,
    students,
    tags,
    myProjects,
    allCourseProjects: viewer.isTeacher ? hydrated : myProjects,
  };
}

export async function saveInstrumentProjectSubmission(
  input: Record<string, unknown>,
  viewer: PortalViewer,
): Promise<{ project?: InstrumentProjectRecord; error?: string }> {
  await ensureInstrumentosPortalSchemaAndSeed();

  const existingId = typeof input.id === 'string' && /^[0-9a-f-]{36}$/i.test(input.id.trim()) ? input.id.trim() : null;
  const title = String(input.title ?? '').trim();
  if (title.length < 2) {
    return { error: 'Ingresá el nombre del instrumento (mínimo 2 caracteres).' };
  }

  const requestedSlug = slugifyPortalSegment(String(input.slug || title));
  if (!requestedSlug) {
    return { error: 'No se pudo generar un identificador URL válido para el instrumento.' };
  }

  const courseId = String(input.courseId || 'i2').trim().toLowerCase() === 'i1' ? 'i1' : 'i2';
  const year = Math.max(2015, Math.min(2035, Number(input.year || new Date().getFullYear()) || 2026));
  const workTitle = String(input.workTitle ?? '').trim();
  const aliases = Array.isArray(input.aliases)
    ? asStringArray(input.aliases)
    : String(input.aliases ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
  const synopsis = String(input.synopsis ?? '').trim();
  const description = String(input.description ?? '').trim();
  const cohortGroup = String(input.cohortGroup ?? '').trim();
  const family = String(input.family ?? '').trim();
  const sachsHornbostel = String(input.sachsHornbostel ?? '').trim();
  const teachers = Array.isArray(input.teachers)
    ? asStringArray(input.teachers)
    : String(input.teachers ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const memberUserIds = Array.from(
    new Set([
      ...asStringArray(input.memberUserIds).filter((uid) => /^[0-9a-f-]{36}$/i.test(uid)),
      ...(!viewer.isTeacher ? [viewer.id] : []),
    ]),
  );

  // Resolve names from User table for registered IDs + keep any extra typed names
  let resolvedMemberNames: string[] = [];
  if (memberUserIds.length > 0) {
    const uRes = await query<{ id: string; name: string | null; email: string | null }>(
      `SELECT "id"::text AS "id", "name", "email" FROM "User" WHERE "id" = ANY($1::uuid[])`,
      [memberUserIds],
    );
    const nameById = new Map((uRes.data ?? []).map((u) => [u.id, String(u.name || u.email || '').trim()]));
    for (const uid of memberUserIds) {
      const nm = nameById.get(uid);
      if (nm) resolvedMemberNames.push(nm);
    }
  }
  const extraNames = Array.isArray(input.memberNames)
    ? asStringArray(input.memberNames)
    : String(input.memberNames ?? '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
  for (const nm of extraNames) {
    if (!resolvedMemberNames.some((existing) => existing.toLowerCase() === nm.toLowerCase())) {
      resolvedMemberNames.push(nm);
    }
  }
  if (resolvedMemberNames.length === 0) {
    resolvedMemberNames = [viewer.name];
  }

  const heroImageUrl = String(input.heroImageUrl ?? '').trim();
  const heroVideoUrl = String(input.heroVideoUrl ?? '').trim();
  const obraVideoUrl = String(input.obraVideoUrl ?? '').trim();
  const coloquioVideoUrl = String(input.coloquioVideoUrl ?? '').trim();
  const gallery = asGallery(input.gallery);
  const proyectoPdfUrl = String(input.proyectoPdfUrl ?? '').trim();
  const partituraPdfUrl = String(input.partituraPdfUrl ?? '').trim();
  const vlogUrl = String(input.vlogUrl ?? '').trim();
  const repoUrl = String(input.repoUrl ?? '').trim();
  const links = asLinks(input.links);
  const ethics = asEthicsProse(input.ethics);
  const moaieVector = normalizeMoaieVector(input.moaieVector);
  const moaieText = asMoaieText(input.moaieText);
  const moaieRecursive = Boolean(input.moaieRecursive);
  const interfaceProfile = normalizeInterfaceProfile(input.interfaceProfile);
  const acousticContent = String(input.acousticContent ?? '').trim();
  const aiAttribution = String(input.aiAttribution ?? '').trim();

  const action = String(input.action || 'save_draft');
  if (!viewer.isTeacher && (action === 'publish' || action === 'needs_changes' || input.status === 'published')) {
    return { error: 'Solo los docentes de la cátedra pueden publicar o moderar obras en MODI.' };
  }
  let nextStatus: ProjectStatus = 'draft';
  if (action === 'submit') {
    if (!synopsis) return { error: 'Completá la sinopsis breve antes de entregar el proyecto.' };
    nextStatus = 'submitted';
  } else if (viewer.isTeacher && (action === 'publish' || input.status === 'published')) {
    nextStatus = 'published';
  } else if (viewer.isTeacher && (action === 'needs_changes' || input.status === 'needs_changes')) {
    nextStatus = 'needs_changes';
  }

  const featured = viewer.isTeacher ? Boolean(input.featured) : false;
  const teacherFeedback = viewer.isTeacher ? String(input.teacherFeedback ?? '').trim() : undefined;
  const score =
    viewer.isTeacher && input.score !== null && input.score !== undefined && input.score !== ''
      ? Number(input.score)
      : undefined;

  let projectId = existingId;
  let finalSlug = requestedSlug;

  if (projectId) {
    const check = await query<Record<string, unknown>>(
      `SELECT "id", "slug", "createdBy", "memberUserIds", "status", "featured", "teacherFeedback", "score"
       FROM "InstrumentProject" WHERE "id" = $1::uuid LIMIT 1`,
      [projectId],
    );
    const cur = check.data?.[0];
    if (!cur) return { error: 'No se encontró el proyecto a actualizar.' };
    const canEdit =
      viewer.isTeacher ||
      String(cur.createdBy || '') === viewer.id ||
      asStringArray(cur.memberUserIds).includes(viewer.id);
    if (!canEdit) return { error: 'No tenés permisos para editar este proyecto.' };

    // Preserve published status if already published and student/teacher is just saving edits
    if (action === 'save_draft' && cur.status === 'published') {
      nextStatus = 'published';
    } else if (action === 'save_draft' && cur.status === 'submitted' && !viewer.isTeacher) {
      nextStatus = 'submitted';
    }

    finalSlug = String(cur.slug);
    const upd = await query<{ id: string }>(
      `UPDATE "InstrumentProject"
       SET "title" = $2,
           "workTitle" = $3,
           "aliases" = $4::jsonb,
           "synopsis" = $5,
           "description" = $6,
           "courseId" = $7,
           "year" = $8,
           "cohortGroup" = $9,
           "family" = $10,
           "sachsHornbostel" = $11,
           "teachers" = $12::jsonb,
           "memberUserIds" = $13::jsonb,
           "memberNames" = $14::jsonb,
           "heroImageUrl" = $15,
           "heroVideoUrl" = $16,
           "obraVideoUrl" = $17,
           "coloquioVideoUrl" = $18,
           "gallery" = $19::jsonb,
           "proyectoPdfUrl" = $20,
           "partituraPdfUrl" = $21,
           "vlogUrl" = $22,
           "repoUrl" = $23,
           "links" = $24::jsonb,
           "ethics" = $25::jsonb,
           "moaieVector" = $26::jsonb,
           "moaieText" = $27::jsonb,
           "moaieRecursive" = $28,
           "interfaceProfile" = $29::jsonb,
           "acousticContent" = $30,
           "aiAttribution" = $31,
           "featured" = $32,
           "status" = $33,
           "teacherFeedback" = $34,
           "score" = $35,
           "submittedAt" = CASE WHEN $33 IN ('submitted', 'published') THEN COALESCE("submittedAt", now()) ELSE "submittedAt" END,
           "publishedAt" = CASE WHEN $33 = 'published' THEN COALESCE("publishedAt", now()) ELSE "publishedAt" END,
           "updatedAt" = now()
       WHERE "id" = $1::uuid
       RETURNING "id"`,
      [
        projectId,
        title,
        workTitle,
        JSON.stringify(aliases),
        synopsis,
        description,
        courseId,
        year,
        cohortGroup,
        family,
        sachsHornbostel,
        JSON.stringify(teachers),
        JSON.stringify(memberUserIds),
        JSON.stringify(resolvedMemberNames),
        heroImageUrl,
        heroVideoUrl,
        obraVideoUrl,
        coloquioVideoUrl,
        JSON.stringify(gallery),
        proyectoPdfUrl,
        partituraPdfUrl,
        vlogUrl,
        repoUrl,
        JSON.stringify(links),
        JSON.stringify(ethics),
        JSON.stringify(moaieVector),
        JSON.stringify(moaieText),
        moaieRecursive,
        JSON.stringify(interfaceProfile),
        acousticContent,
        aiAttribution,
        viewer.isTeacher ? featured : Boolean(cur.featured),
        nextStatus,
        teacherFeedback !== undefined ? teacherFeedback : String(cur.teacherFeedback || ''),
        score !== undefined ? score : (cur.score ?? null),
      ],
    );
    if (upd.error) return { error: 'Error al actualizar el proyecto en Postgres.' };
  } else {
    // Ensure unique slug
    const slugCollision = await query<{ id: string }>(
      `SELECT "id" FROM "InstrumentProject" WHERE "slug" = $1 LIMIT 1`,
      [finalSlug],
    );
    if (slugCollision.data && slugCollision.data.length > 0) {
      finalSlug = `${finalSlug}-${year}-${Math.random().toString(36).slice(2, 5)}`;
    }

    const ins = await query<{ id: string }>(
      `INSERT INTO "InstrumentProject" (
         "slug", "title", "workTitle", "aliases", "synopsis", "description",
         "courseId", "year", "cohortGroup", "family", "sachsHornbostel",
         "teachers", "memberUserIds", "memberNames",
         "heroImageUrl", "heroVideoUrl", "obraVideoUrl", "coloquioVideoUrl", "gallery",
         "proyectoPdfUrl", "partituraPdfUrl", "vlogUrl", "repoUrl", "links",
         "ethics", "moaieVector", "moaieText", "moaieRecursive", "interfaceProfile",
         "acousticContent", "aiAttribution", "featured", "status",
         "teacherFeedback", "score", "createdBy",
         "submittedAt", "publishedAt"
       )
       VALUES (
         $1, $2, $3, $4::jsonb, $5, $6,
         $7, $8, $9, $10, $11,
         $12::jsonb, $13::jsonb, $14::jsonb,
         $15, $16, $17, $18, $19::jsonb,
         $20, $21, $22, $23, $24::jsonb,
         $25::jsonb, $26::jsonb, $27::jsonb, $28, $29::jsonb,
         $30, $31, $32, $33,
         $34, $35, $36::uuid,
         CASE WHEN $33 IN ('submitted', 'published') THEN now() ELSE NULL END,
         CASE WHEN $33 = 'published' THEN now() ELSE NULL END
       )
       RETURNING "id"`,
      [
        finalSlug,
        title,
        workTitle,
        JSON.stringify(aliases),
        synopsis,
        description,
        courseId,
        year,
        cohortGroup,
        family,
        sachsHornbostel,
        JSON.stringify(teachers),
        JSON.stringify(memberUserIds),
        JSON.stringify(resolvedMemberNames),
        heroImageUrl,
        heroVideoUrl,
        obraVideoUrl,
        coloquioVideoUrl,
        JSON.stringify(gallery),
        proyectoPdfUrl,
        partituraPdfUrl,
        vlogUrl,
        repoUrl,
        JSON.stringify(links),
        JSON.stringify(ethics),
        JSON.stringify(moaieVector),
        JSON.stringify(moaieText),
        moaieRecursive,
        JSON.stringify(interfaceProfile),
        acousticContent,
        aiAttribution,
        featured,
        nextStatus,
        teacherFeedback ?? '',
        score ?? null,
        viewer.id,
      ],
    );
    if (ins.error || !ins.data?.[0]) {
      return { error: 'No se pudo crear el proyecto en la base de datos.' };
    }
    projectId = String(ins.data[0].id);
  }

  // Sync tagAssignments array if provided
  if (Array.isArray(input.tagAssignments) && projectId) {
    const wanted: Array<{ slug: string; dimension: EthicsDimension; justification: string }> = [];
    for (const raw of input.tagAssignments) {
      if (!raw || typeof raw !== 'object') continue;
      const rec = raw as Record<string, unknown>;
      const s = slugifyPortalSegment(String(rec.slug ?? ''));
      if (!s) continue;
      const d = isEthicsDimension(rec.dimension) ? rec.dimension : 'modo_mediacion';
      const j = String(rec.justification ?? '').trim().slice(0, 500);
      wanted.push({ slug: s, dimension: d, justification: j });
    }

    const tagLookup = await query<{ id: string; slug: string }>(
      `SELECT "id"::text AS "id", "slug" FROM "EthicsTag" WHERE "slug" = ANY($1::text[])`,
      [wanted.map((w) => w.slug)],
    );
    const idBySlug = new Map((tagLookup.data ?? []).map((t) => [t.slug, t.id]));
    const keepTagIds: string[] = [];

    for (const w of wanted) {
      const tid = idBySlug.get(w.slug);
      if (!tid) continue;
      keepTagIds.push(tid);
      await query(
        `INSERT INTO "InstrumentEthicsTag" ("instrumentId", "tagId", "dimension", "justification", "addedBy", "addedByName")
         VALUES ($1::uuid, $2::uuid, $3, $4, $5::uuid, $6)
         ON CONFLICT ("instrumentId", "tagId")
         DO UPDATE SET "dimension" = EXCLUDED."dimension", "justification" = EXCLUDED."justification"`,
        [projectId, tid, w.dimension, w.justification, viewer.id, viewer.name],
      );
    }

    if (keepTagIds.length > 0) {
      await query(
        `DELETE FROM "InstrumentEthicsTag" WHERE "instrumentId" = $1::uuid AND NOT ("tagId" = ANY($2::uuid[]))`,
        [projectId, keepTagIds],
      );
    } else {
      await query(`DELETE FROM "InstrumentEthicsTag" WHERE "instrumentId" = $1::uuid`, [projectId]);
    }
  }

  const detail = await getProjectBySlug(finalSlug, viewer);
  return { project: detail?.project };
}

/**
 * Projects a published `InstrumentProjectRecord` into the SOOG `<soog-dashboard>` shape
 * so student instruments also appear alongside the SOOG corpus radar!
 */
export function projectRecordToPublicSoogInstrument(proj: InstrumentProjectRecord): PublicInstrument {
  const empty = proj.moaieVector.every((v) => v === 0);
  return {
    id: `portal/${proj.slug}`,
    title: proj.title,
    year: proj.year,
    family: proj.family || undefined,
    layer: 'hybrid',
    sachsHornbostel: proj.sachsHornbostel || undefined,
    authors: proj.memberNames,
    person: proj.memberNames[0] || undefined,
    url: `https://instrumentos.musiki.org.ar/${proj.slug}`,
    img: proj.heroImageUrl || undefined,
    fictional: false,
    moaie: {
      vector: proj.moaieVector,
      empty,
      text: proj.moaieText,
      recursive: proj.moaieRecursive,
    },
    profile: proj.interfaceProfile,
    connect: proj.appliedTags.map((t) => t.label),
    hyper: ETHICS_DIMENSIONS.filter((d) => proj.appliedTags.some((t) => t.dimension === d)),
    tags: Array.from(new Set([proj.courseId, ...proj.appliedTags.map((t) => t.slug)])),
    videos: [],
  };
}
