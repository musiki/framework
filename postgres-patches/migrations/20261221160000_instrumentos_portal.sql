-- Portal instrumentos.musiki.org.ar + TP Proyecto (i1 / i2)
-- Ética Instrumental (Tresch & Dolan 2013), etiquetas repetibles con definición editable,
-- votación de consenso de pares estilo Reddit, foro de página y modelo MOAIE.

BEGIN;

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

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'InstrumentProject_status_check') THEN
    ALTER TABLE "InstrumentProject"
      ADD CONSTRAINT "InstrumentProject_status_check"
      CHECK ("status" IN ('draft', 'submitted', 'needs_changes', 'published'));
  END IF;
END $$;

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

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'EthicsTag_dimension_check') THEN
    ALTER TABLE "EthicsTag"
      ADD CONSTRAINT "EthicsTag_dimension_check"
      CHECK ("dimension" IN ('disposicion_material', 'modo_mediacion', 'mapa_mediacion', 'teleologia'));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'EthicsTag_status_check') THEN
    ALTER TABLE "EthicsTag"
      ADD CONSTRAINT "EthicsTag_status_check"
      CHECK ("status" IN ('proposed', 'active', 'archived'));
  END IF;
END $$;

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
  CONSTRAINT "EthicsVote_unique" UNIQUE ("targetType", "targetId", "userId"),
  CONSTRAINT "EthicsVote_target_check" CHECK ("targetType" IN ('instrument_tag', 'tag', 'comment')),
  CONSTRAINT "EthicsVote_value_check" CHECK ("value" IN (-1, 1))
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
  "updatedAt"      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "EthicsForumComment_scope_check" CHECK ("scopeType" IN ('tag', 'instrument'))
);

CREATE INDEX IF NOT EXISTS "EthicsForumComment_scope_idx"
  ON "EthicsForumComment" ("scopeType", "scopeSlug", "createdAt" ASC);

COMMIT;
