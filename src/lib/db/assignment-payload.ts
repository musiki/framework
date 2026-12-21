const JSONB_ASSIGNMENT_COLUMNS = new Set(['options', 'settings']);

const canonicalizeValue = (value: unknown): unknown => {
  if (value instanceof Date) return value.toISOString();
  if (value === undefined) return null;
  if (Array.isArray(value)) return value.map((item) => canonicalizeValue(item));
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return Object.keys(record)
      .sort((left, right) => left.localeCompare(right, 'en'))
      .reduce<Record<string, unknown>>((acc, key) => {
        const next = record[key];
        if (next !== undefined) {
          acc[key] = canonicalizeValue(next);
        }
        return acc;
      }, {});
  }
  return value;
};

/**
 * Compares an existing Assignment DB value against a candidate value.
 * Canonicalizes nested object key order so PostgreSQL jsonb key reordering
 * does not trigger perpetual UPDATE loops on every sync cycle.
 */
export function assignmentValuesDiffer(left: unknown, right: unknown): boolean {
  const l = canonicalizeValue(left);
  const r = canonicalizeValue(right);

  if (l === null && r === null) return false;
  if (l === null || r === null) return true;

  if (typeof l === 'string' || typeof r === 'string') {
    return String(l ?? '') !== String(r ?? '');
  }

  if (typeof l === 'number' || typeof r === 'number') {
    const ln = Number(l ?? NaN);
    const rn = Number(r ?? NaN);
    if (Number.isNaN(ln) && Number.isNaN(rn)) return false;
    return ln !== rn;
  }

  return JSON.stringify(l) !== JSON.stringify(r);
}

/**
 * Serializes jsonb columns (especially JS arrays like `options`) to JSON text
 * before passing parameters to node-pg, which otherwise formats JS arrays using
 * PostgreSQL array literal syntax (`{"a","b"}`) and fails jsonb parsing (22P02).
 */
export function serializeAssignmentSqlValue(column: string, value: unknown): unknown {
  if (!JSONB_ASSIGNMENT_COLUMNS.has(column)) return value;
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  return JSON.stringify(canonicalizeValue(value));
}
