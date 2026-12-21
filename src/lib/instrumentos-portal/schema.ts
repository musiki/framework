import { query } from '../db/pool.ts';
import { SEED_ETHICS_TAGS, SEED_PROJECTS } from './seed-data.ts';

let ensurePromise: Promise<boolean> | null = null;

export const instrumentosPortalSchemaSql = `
CREATE TABLE IF NOT EXISTS "InstrumentProject" (
  "id"                uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug"              text        NOT NULL UNIQUE,
  "title"             text        NOT NULL,
  "workTitle"         text        NOT NULL DEFAULT '',
  "aliases"           jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "synopsis"          text        NOT NULL DEFAULT '',
  "description"       text        NOT NULL DEFAULT '',
  "courseId"          text        NOT NULL DEFAULT 'i2',
  "year"              integer     NOT NULL DEFAULT 2026,
  "cohortGroup"       text        NOT NULL DEFAULT '',
  "family"            text        NOT NULL DEFAULT '',
  "sachsHornbostel"   text        NOT NULL DEFAULT '',
  "teachers"          jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "memberUserIds"     jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "memberNames"       jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "heroImageUrl"      text        NOT NULL DEFAULT '',
  "heroVideoUrl"      text        NOT NULL DEFAULT '',
  "obraVideoUrl"      text        NOT NULL DEFAULT '',
  "coloquioVideoUrl"  text        NOT NULL DEFAULT '',
  "gallery"           jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "proyectoPdfUrl"    text        NOT NULL DEFAULT '',
  "partituraPdfUrl"   text        NOT NULL DEFAULT '',
  "vlogUrl"           text        NOT NULL DEFAULT '',
  "repoUrl"           text        NOT NULL DEFAULT '',
  "links"             jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "ethics"            jsonb       NOT NULL DEFAULT '{}'::jsonb,
  "moaieVector"       jsonb       NOT NULL DEFAULT '[0,0,0,0,0]'::jsonb,
  "moaieText"         jsonb       NOT NULL DEFAULT '{}'::jsonb,
  "moaieRecursive"    boolean     NOT NULL DEFAULT false,
  "interfaceProfile"  jsonb       NOT NULL DEFAULT '{}'::jsonb,
  "acousticContent"   text        NOT NULL DEFAULT '',
  "aiAttribution"     text        NOT NULL DEFAULT '',
  "extraYaml"         jsonb       NOT NULL DEFAULT '{}'::jsonb,
  "featured"          boolean     NOT NULL DEFAULT false,
  "status"            text        NOT NULL DEFAULT 'draft',
  "teacherFeedback"   text        NOT NULL DEFAULT '',
  "score"             numeric     NULL,
  "createdBy"         uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "submittedAt"       timestamptz NULL,
  "publishedAt"       timestamptz NULL,
  "createdAt"         timestamptz NOT NULL DEFAULT now(),
  "updatedAt"         timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "InstrumentProject_status_year_idx"
  ON "InstrumentProject" ("status", "year" DESC, "updatedAt" DESC);
CREATE INDEX IF NOT EXISTS "InstrumentProject_course_idx"
  ON "InstrumentProject" ("courseId", "year" DESC);

CREATE TABLE IF NOT EXISTS "EthicsTag" (
  "id"             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug"           text        NOT NULL UNIQUE,
  "dimension"      text        NOT NULL,
  "label"          text        NOT NULL,
  "shortDef"       text        NOT NULL DEFAULT '',
  "definitionMd"   text        NOT NULL DEFAULT '',
  "exampleText"    text        NOT NULL DEFAULT '',
  "links"          jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "obsidianPath"   text        NULL,
  "isSeed"         boolean     NOT NULL DEFAULT false,
  "status"         text        NOT NULL DEFAULT 'active',
  "createdBy"      uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "createdByName"  text        NOT NULL DEFAULT '',
  "updatedBy"      uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "createdAt"      timestamptz NOT NULL DEFAULT now(),
  "updatedAt"      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "EthicsTag_dimension_idx"
  ON "EthicsTag" ("dimension", "status", "label");

CREATE TABLE IF NOT EXISTS "EthicsTagVersion" (
  "id"             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "tagId"          uuid        NOT NULL REFERENCES "EthicsTag"("id") ON DELETE CASCADE,
  "shortDef"       text        NOT NULL DEFAULT '',
  "definitionMd"   text        NOT NULL DEFAULT '',
  "exampleText"    text        NOT NULL DEFAULT '',
  "links"          jsonb       NOT NULL DEFAULT '[]'::jsonb,
  "editNote"       text        NOT NULL DEFAULT '',
  "editedBy"       uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "editedByName"   text        NOT NULL DEFAULT '',
  "createdAt"      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "EthicsTagVersion_tag_created_idx"
  ON "EthicsTagVersion" ("tagId", "createdAt" DESC);

CREATE TABLE IF NOT EXISTS "InstrumentEthicsTag" (
  "id"             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "instrumentId"   uuid        NOT NULL REFERENCES "InstrumentProject"("id") ON DELETE CASCADE,
  "tagId"          uuid        NOT NULL REFERENCES "EthicsTag"("id") ON DELETE CASCADE,
  "dimension"      text        NOT NULL,
  "justification"  text        NOT NULL DEFAULT '',
  "addedBy"        uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "addedByName"    text        NOT NULL DEFAULT '',
  "createdAt"      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "InstrumentEthicsTag_unique" UNIQUE ("instrumentId", "tagId")
);

CREATE INDEX IF NOT EXISTS "InstrumentEthicsTag_instrument_idx"
  ON "InstrumentEthicsTag" ("instrumentId", "dimension");
CREATE INDEX IF NOT EXISTS "InstrumentEthicsTag_tag_idx"
  ON "InstrumentEthicsTag" ("tagId");

CREATE TABLE IF NOT EXISTS "EthicsVote" (
  "id"             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "targetType"     text        NOT NULL,
  "targetId"       uuid        NOT NULL,
  "userId"         uuid        NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "value"          smallint    NOT NULL,
  "createdAt"      timestamptz NOT NULL DEFAULT now(),
  "updatedAt"      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "EthicsVote_unique" UNIQUE ("targetType", "targetId", "userId")
);

CREATE INDEX IF NOT EXISTS "EthicsVote_target_idx"
  ON "EthicsVote" ("targetType", "targetId");

CREATE TABLE IF NOT EXISTS "EthicsForumComment" (
  "id"             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  "scopeType"      text        NOT NULL,
  "scopeSlug"      text        NOT NULL,
  "parentId"       uuid        NULL REFERENCES "EthicsForumComment"("id") ON DELETE CASCADE,
  "authorUserId"   uuid        NULL REFERENCES "User"("id") ON DELETE SET NULL,
  "authorName"     text        NOT NULL DEFAULT 'Participante',
  "body"           text        NOT NULL,
  "createdAt"      timestamptz NOT NULL DEFAULT now(),
  "updatedAt"      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "EthicsForumComment_scope_idx"
  ON "EthicsForumComment" ("scopeType", "scopeSlug", "createdAt" ASC);
`;

export async function ensureInstrumentosPortalSchemaAndSeed(): Promise<boolean> {
  if (!ensurePromise) {
    ensurePromise = (async () => {
      const ddl = await query(instrumentosPortalSchemaSql, undefined, 1);
      if (ddl.error) {
        ensurePromise = null;
        return false;
      }

      // 1. Seed EthicsTags idempotently
      for (const tag of SEED_ETHICS_TAGS) {
        const res = await query<{ id: string }>(
          `INSERT INTO "EthicsTag" (
             "slug", "dimension", "label", "shortDef", "definitionMd",
             "exampleText", "links", "obsidianPath", "isSeed", "status", "createdByName"
           )
           VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, true, 'active', 'Cátedra Instrumento')
           ON CONFLICT ("slug") DO NOTHING
           RETURNING "id"`,
          [
            tag.slug,
            tag.dimension,
            tag.label,
            tag.shortDef,
            tag.definitionMd,
            tag.exampleText,
            JSON.stringify(tag.links),
            tag.obsidianPath,
          ],
          1,
        );
        const insertedId = res.data?.[0]?.id;
        if (insertedId) {
          await query(
            `INSERT INTO "EthicsTagVersion" (
               "tagId", "shortDef", "definitionMd", "exampleText", "links", "editNote", "editedByName"
             )
             VALUES ($1, $2, $3, $4, $5::jsonb, 'Definición inicial (Tresch & Dolan / Cátedra)', 'Cátedra Instrumento')`,
            [insertedId, tag.shortDef, tag.definitionMd, tag.exampleText, JSON.stringify(tag.links)],
            1,
          );
        }
      }

      // Map slug -> tagId
      const allTagsRes = await query<{ id: string; slug: string }>(`SELECT "id", "slug" FROM "EthicsTag"`, undefined, 1);
      const tagIdBySlug = new Map<string, string>();
      for (const row of allTagsRes.data ?? []) {
        tagIdBySlug.set(row.slug, row.id);
      }

      // 2. Seed initial real projects (G02, G03, G12) idempotently
      for (const proj of SEED_PROJECTS) {
        // Attempt best-effort user match for memberNames
        const matchedUserIds: string[] = [];
        for (const fullName of proj.memberNames) {
          const parts = fullName.trim().split(/\s+/);
          const last = parts[parts.length - 1] || '';
          const first = parts[0] || '';
          if (last.length >= 3) {
            const uRes = await query<{ id: string }>(
              `SELECT "id" FROM "User" WHERE "name" ILIKE $1 AND "name" ILIKE $2 LIMIT 1`,
              [`%${first}%`, `%${last}%`],
              1,
            );
            if (uRes.data?.[0]?.id) matchedUserIds.push(String(uRes.data[0].id));
          }
        }

        const pRes = await query<{ id: string }>(
          `INSERT INTO "InstrumentProject" (
             "slug", "title", "workTitle", "aliases", "synopsis", "description",
             "courseId", "year", "cohortGroup", "family", "sachsHornbostel",
             "teachers", "memberUserIds", "memberNames",
             "heroImageUrl", "heroVideoUrl", "obraVideoUrl", "coloquioVideoUrl", "gallery",
             "proyectoPdfUrl", "partituraPdfUrl", "vlogUrl", "repoUrl", "links",
             "ethics", "moaieVector", "moaieText", "moaieRecursive", "interfaceProfile",
             "acousticContent", "aiAttribution", "featured", "status", "submittedAt", "publishedAt"
           )
           VALUES (
             $1, $2, $3, $4::jsonb, $5, $6,
             $7, $8, $9, $10, $11,
             $12::jsonb, $13::jsonb, $14::jsonb,
             $15, $16, $17, $18, $19::jsonb,
             $20, $21, $22, $23, $24::jsonb,
             $25::jsonb, $26::jsonb, $27::jsonb, $28, $29::jsonb,
             $30, $31, $32, $33, now(), now()
           )
           ON CONFLICT ("slug") DO NOTHING
           RETURNING "id"`,
          [
            proj.slug,
            proj.title,
            proj.workTitle,
            JSON.stringify(proj.aliases),
            proj.synopsis,
            proj.description,
            proj.courseId,
            proj.year,
            proj.cohortGroup,
            proj.family,
            proj.sachsHornbostel,
            JSON.stringify(proj.teachers),
            JSON.stringify(matchedUserIds),
            JSON.stringify(proj.memberNames),
            proj.heroImageUrl,
            proj.heroVideoUrl,
            proj.obraVideoUrl,
            proj.coloquioVideoUrl,
            JSON.stringify(proj.gallery),
            proj.proyectoPdfUrl,
            proj.partituraPdfUrl,
            proj.vlogUrl,
            proj.repoUrl,
            JSON.stringify(proj.links),
            JSON.stringify(proj.ethics),
            JSON.stringify(proj.moaieVector),
            JSON.stringify(proj.moaieText),
            proj.moaieRecursive,
            JSON.stringify(proj.interfaceProfile),
            proj.acousticContent,
            proj.aiAttribution,
            proj.featured,
            proj.status,
          ],
          1,
        );

        const projectId = pRes.data?.[0]?.id;
        if (projectId) {
          for (const assign of proj.tagAssignments) {
            const tagId = tagIdBySlug.get(assign.slug);
            if (!tagId) continue;
            await query(
              `INSERT INTO "InstrumentEthicsTag" (
                 "instrumentId", "tagId", "dimension", "justification", "addedByName"
               )
               VALUES ($1, $2, $3, $4, $5)
               ON CONFLICT ("instrumentId", "tagId") DO NOTHING`,
              [projectId, tagId, assign.dimension, assign.justification, proj.cohortGroup || 'Grupo'],
              1,
            );
          }
        }
      }

      return true;
    })();
  }
  return ensurePromise;
}
