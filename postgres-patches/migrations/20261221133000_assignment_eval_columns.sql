BEGIN;

-- Columnas del catálogo de evaluaciones en "Assignment".
--
-- En producción "Assignment" conservaba únicamente el esquema mínimo inicial
-- (id, courseId, slug), mientras que eval-sync, /api/eval/submit y agenda
-- intentaban escribir metadatos del catálogo (type, mode, points, prompt, group,
-- options, contentHash, contentVersion, settings, weight, etc.), inundando el
-- log de PostgreSQL con errores 42703 antes del filtro de columnas en cliente y
-- descartando silenciosamente los metadatos después.
--
-- Todas las columnas son aditivas (nullable o con DEFAULT) para preservar la
-- compatibilidad con los INSERT mínimos de asignaciones __meta__.

ALTER TABLE public."Assignment"
  ADD COLUMN IF NOT EXISTS "weight"         double precision DEFAULT 1,
  ADD COLUMN IF NOT EXISTS "title"          text,
  ADD COLUMN IF NOT EXISTS "description"    text,
  ADD COLUMN IF NOT EXISTS "type"           text,
  ADD COLUMN IF NOT EXISTS "mode"           text,
  ADD COLUMN IF NOT EXISTS "points"         double precision DEFAULT 0,
  ADD COLUMN IF NOT EXISTS "prompt"         text,
  ADD COLUMN IF NOT EXISTS "group"          text,
  ADD COLUMN IF NOT EXISTS "options"        jsonb            DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS "lessonId"       text,
  ADD COLUMN IF NOT EXISTS "sourcePath"     text,
  ADD COLUMN IF NOT EXISTS "noteType"       text,
  ADD COLUMN IF NOT EXISTS "noteTypeLabel"  text,
  ADD COLUMN IF NOT EXISTS "contentHash"    text,
  ADD COLUMN IF NOT EXISTS "contentVersion" text,
  ADD COLUMN IF NOT EXISTS "settings"       jsonb            DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS "updatedAt"      timestamptz      DEFAULT now();

CREATE INDEX IF NOT EXISTS "Assignment_courseId_idx"
  ON public."Assignment" ("courseId");

COMMIT;
