import type { MoaieAxis } from '../instruments/projection.ts';

export type EthicsDimension =
  | 'disposicion_material'
  | 'modo_mediacion'
  | 'mapa_mediacion'
  | 'teleologia';

export const ETHICS_DIMENSIONS: readonly EthicsDimension[] = [
  'disposicion_material',
  'modo_mediacion',
  'mapa_mediacion',
  'teleologia',
] as const;

export type EthicsDimensionMeta = {
  id: EthicsDimension;
  order: number;
  title: string;
  foucaultAxis: string;
  treschDolanTerm: string;
  guidingQuestion: string;
  subAxes: string[];
  accentColor: string;
  promptHint: string;
};

export const ETHICS_DIMENSION_META: Record<EthicsDimension, EthicsDimensionMeta> = {
  disposicion_material: {
    id: 'disposicion_material',
    order: 1,
    title: 'Disposición material',
    foucaultAxis: 'Sustancia ética',
    treschDolanTerm: 'Material disposition',
    guidingQuestion: '¿De qué está hecho, cómo se disponen sus partes y cuáles son necesarias (invariantes) frente a las accesorias o variables?',
    subAxes: [
      'Origen / ontogenia material',
      'Partes constitutivas (conformación de tipo-familia)',
      'Variabilidad y reterritorialización (filogenia)',
    ],
    accentColor: '#eab308',
    promptHint: 'Describí los materiales, transductores, cadenas físicas/digitales y qué elementos definen la identidad del instrumento frente a sus variaciones posibles.',
  },
  modo_mediacion: {
    id: 'modo_mediacion',
    order: 2,
    title: 'Modo de mediación',
    foucaultAxis: 'Trabajo ético',
    treschDolanTerm: 'Mode of mediation ("Who’s playing whom?")',
    guidingQuestion: '¿Quién toca a quién? ¿Es pasivo/obediente o autónomo, transparente o modulante, visible u oculto, tangible o intangible?',
    subAxes: [
      'Acoplamiento físico y gestual (tangible, intangible, rasgado, percutido, sin contacto…)',
      'Transformación y visibilidad (transparente ↔ modulante, visible ↔ oculto/ambiguo)',
      'Agenciamiento (responsivo-pasivo ↔ danza de agencia recíproca ↔ autónomo / intersubjetivo)',
    ],
    accentColor: '#84cc16',
    promptHint: 'Explicá cómo interactúan cuerpo, gesto y señal: grados de control o indocilidad, qué amplifica o filtra el dispositivo y cómo se distribuye la agencia.',
  },
  mapa_mediacion: {
    id: 'mapa_mediacion',
    order: 3,
    title: 'Mapa de mediación',
    foucaultAxis: 'Modo de sujeción',
    treschDolanTerm: 'Map of mediations (Experimental systems / Orchestration)',
    guidingQuestion: '¿En qué red socio-técnica, espacial, notacional e institucional opera el instrumento?',
    subAxes: [
      'Instrumentación, orquestación y relación con otros dispositivos',
      'Partitura, reglas, protocolos y técnicos/operadores visibles o invisibles',
      'Espacio escénico/acústico, prácticas culturales e implicancias sociales',
    ],
    accentColor: '#a78bfa',
    promptHint: 'Trazá la coreografía de elementos: intérpretes, operadores, partitura/reglas, proyección, sala, genealogía de instrumentos afines y contexto institucional.',
  },
  teleologia: {
    id: 'teleologia',
    order: 4,
    title: 'Teleología',
    foucaultAxis: 'Telos (+ apertura colectiva y cosmológica de Hadot)',
    treschDolanTerm: 'Telos / Ends of instruments',
    guidingQuestion: '¿Hacia qué fines estéticos, lúdicos, políticos, perceptivos o desplazados se orienta y qué vínculo propone con el colectivo?',
    subAxes: [
      'Finalidad estética y perceptiva de la obra-instrumento',
      'Desplazamiento o resignificación de funciones previas',
      'Relación con el público, el colectivo y el entorno cultural/natural',
    ],
    accentColor: '#38bdf8',
    promptHint: 'Formulá el propósito del sistema instrumental: qué busca provocar o transformar, qué funciones previas desvía o resignifica y qué política sedimenta.',
  },
};

export type ExternalLinkItem = {
  label: string;
  url: string;
  kind?: 'youtube' | 'pdf' | 'patch' | 'repo' | 'reference' | 'other';
};

export type GalleryMediaItem = {
  url: string;
  type: 'image' | 'video';
  caption?: string;
};

export type InterfaceProfileKey =
  | 'affordance'
  | 'liveness'
  | 'playability'
  | 'learnability'
  | 'situatedness'
  | 'mediality'
  | 'mapping'
  | 'sensorimotor_scheme'
  | 'ergonomics'
  | 'expressivity';

export const INTERFACE_PROFILE_KEYS: readonly InterfaceProfileKey[] = [
  'affordance',
  'liveness',
  'playability',
  'learnability',
  'situatedness',
  'mediality',
  'mapping',
  'sensorimotor_scheme',
  'ergonomics',
  'expressivity',
] as const;

export const INTERFACE_PROFILE_LABELS: Record<InterfaceProfileKey, string> = {
  affordance: 'Affordance',
  liveness: 'Liveness',
  playability: 'Playability',
  learnability: 'Learnability',
  situatedness: 'Situatedness',
  mediality: 'Mediality',
  mapping: 'Mapping',
  sensorimotor_scheme: 'Esquema sensoriomotor',
  ergonomics: 'Ergonomía',
  expressivity: 'Expresividad',
};

export const MOAIE_AXIS_META: Record<MoaieAxis, { key: MoaieAxis; label: string; hint: string }> = {
  M: { key: 'M', label: 'M · Materialidad', hint: 'Materiales vibrantes, transductores, señales o medios fijados que sostienen la energía.' },
  O: { key: 'O', label: 'O · Objeto', hint: 'Configuración técnica, cuerpo resonante, topología y ensamblaje del instrumento.' },
  A: { key: 'A', label: 'A · Agente', hint: 'Intérpretes humanos, operadores, algoritmos, mecanismos autónomos o co-agencias.' },
  I: { key: 'I', label: 'I · Interacción', hint: 'Gestos de excitación, control, mapeo, retroalimentación y lectura de partitura/reglas.' },
  E: { key: 'E', label: 'E · Entorno', hint: 'Espacio acústico/escénico, red, público, proyección y marco institucional.' },
};

export type ProjectStatus = 'draft' | 'submitted' | 'needs_changes' | 'published';

export type EthicsTagRecord = {
  id: string;
  slug: string;
  dimension: EthicsDimension;
  label: string;
  shortDef: string;
  definitionMd: string;
  exampleText: string;
  links: ExternalLinkItem[];
  obsidianPath: string | null;
  isSeed: boolean;
  status: 'proposed' | 'active' | 'archived';
  createdBy: string | null;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  voteScore: number;
  upvotes: number;
  downvotes: number;
  myVote: -1 | 0 | 1;
  instrumentCount: number;
};

export type EthicsTagVersionRecord = {
  id: string;
  tagId: string;
  shortDef: string;
  definitionMd: string;
  exampleText: string;
  links: ExternalLinkItem[];
  editNote: string;
  editedBy: string | null;
  editedByName: string;
  createdAt: string;
};

export type AppliedEthicsTag = {
  assignmentId: string;
  tagId: string;
  slug: string;
  label: string;
  dimension: EthicsDimension;
  shortDef: string;
  justification: string;
  addedBy: string | null;
  addedByName: string;
  voteScore: number;
  upvotes: number;
  downvotes: number;
  myVote: -1 | 0 | 1;
};

export type EthicsProseMap = Record<EthicsDimension, string>;

export type InstrumentProjectRecord = {
  id: string;
  slug: string;
  title: string;
  workTitle: string;
  aliases: string[];
  synopsis: string;
  description: string;
  courseId: string;
  year: number;
  cohortGroup: string;
  family: string;
  sachsHornbostel: string;
  teachers: string[];
  memberUserIds: string[];
  memberNames: string[];
  heroImageUrl: string;
  heroVideoUrl: string;
  obraVideoUrl: string;
  coloquioVideoUrl: string;
  gallery: GalleryMediaItem[];
  proyectoPdfUrl: string;
  partituraPdfUrl: string;
  vlogUrl: string;
  repoUrl: string;
  links: ExternalLinkItem[];
  ethics: EthicsProseMap;
  appliedTags: AppliedEthicsTag[];
  moaieVector: [number, number, number, number, number];
  moaieText: Record<MoaieAxis, string>;
  moaieRecursive: boolean;
  interfaceProfile: Record<InterfaceProfileKey, number>;
  acousticContent: string;
  aiAttribution: string;
  extraYaml: Record<string, unknown>;
  featured: boolean;
  status: ProjectStatus;
  teacherFeedback: string;
  score: number | null;
  createdBy: string | null;
  submittedAt: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type EthicsForumCommentRecord = {
  id: string;
  scopeType: 'tag' | 'instrument';
  scopeSlug: string;
  parentId: string | null;
  authorUserId: string | null;
  authorName: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  voteScore: number;
  upvotes: number;
  downvotes: number;
  myVote: -1 | 0 | 1;
};

export function slugifyPortalSegment(raw: string): string {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 80);
}

export function isEthicsDimension(val: unknown): val is EthicsDimension {
  return typeof val === 'string' && (ETHICS_DIMENSIONS as readonly string[]).includes(val);
}

export function clampUnitScore(val: unknown, fallback = 0): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  // Support 0..10 inputs seamlessly by scaling >1 && <=10 to 0..1 if needed, else clamp 0..1
  const normalized = num > 1 && num <= 10 ? num / 10 : num;
  return Math.round(Math.max(0, Math.min(1, normalized)) * 100) / 100;
}

export function normalizeMoaieVector(raw: unknown): [number, number, number, number, number] {
  const arr = Array.isArray(raw) ? raw : [];
  return [
    clampUnitScore(arr[0], 0),
    clampUnitScore(arr[1], 0),
    clampUnitScore(arr[2], 0),
    clampUnitScore(arr[3], 0),
    clampUnitScore(arr[4], 0),
  ];
}

export function normalizeInterfaceProfile(raw: unknown): Record<InterfaceProfileKey, number> {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};
  const out = {} as Record<InterfaceProfileKey, number>;
  for (const key of INTERFACE_PROFILE_KEYS) {
    out[key] = clampUnitScore(src[key], 0.5);
  }
  return out;
}

export function extractYouTubeId(url: string): string | null {
  const clean = String(url || '').trim();
  if (!clean) return null;
  const shortMatch = clean.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  const watchMatch = clean.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const embedMatch = clean.match(/youtube\.com\/(?:embed|shorts)\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  return null;
}

function yamlQuote(val: string): string {
  const clean = String(val ?? '').replace(/\r\n/g, '\n').trim();
  if (!clean) return '""';
  if (/[\n:"'#[\]{}&*!|>%@`]/.test(clean) || /^\s|\s$/.test(clean)) {
    return JSON.stringify(clean);
  }
  return clean;
}

/**
 * Generates the canonical YAML block (compatible with SOOG / t-moaie.md and Musiki Obsidian vaults)
 * displayed at the bottom of every instrument page and used for `.md` export.
 */
export function buildInstrumentCanonicalYaml(project: InstrumentProjectRecord): string {
  const tagsByDim: Record<EthicsDimension, string[]> = {
    disposicion_material: [],
    modo_mediacion: [],
    mapa_mediacion: [],
    teleologia: [],
  };
  for (const t of project.appliedTags) {
    if (tagsByDim[t.dimension] && !tagsByDim[t.dimension].includes(t.slug)) {
      tagsByDim[t.dimension].push(t.slug);
    }
  }

  const lines: string[] = [
    `id: ${yamlQuote(project.slug)}`,
    `title: ${yamlQuote(project.title)}`,
  ];
  if (project.workTitle) lines.push(`work_title: ${yamlQuote(project.workTitle)}`);
  if (project.aliases.length > 0) {
    lines.push('aliases:');
    for (const alias of project.aliases) lines.push(`  - ${yamlQuote(alias)}`);
  }
  lines.push(
    `type: instrument`,
    `project: ${yamlQuote(project.courseId)}`,
    `year: ${project.year}`,
  );
  if (project.cohortGroup) lines.push(`group: ${yamlQuote(project.cohortGroup)}`);
  if (project.family) lines.push(`family: ${yamlQuote(project.family)}`);
  if (project.sachsHornbostel) lines.push(`sachs-hornbostel: ${yamlQuote(project.sachsHornbostel)}`);
  lines.push(`synopsis: ${yamlQuote(project.synopsis)}`);

  lines.push('authors:');
  for (const member of project.memberNames) {
    lines.push(`  - ${yamlQuote(member)}`);
  }
  if (project.teachers.length > 0) {
    lines.push('teachers:');
    for (const teacher of project.teachers) {
      lines.push(`  - ${yamlQuote(teacher)}`);
    }
  }

  lines.push('media:');
  lines.push(`  img: ${yamlQuote(project.heroImageUrl)}`);
  if (project.heroVideoUrl) lines.push(`  hero_video: ${yamlQuote(project.heroVideoUrl)}`);
  if (project.obraVideoUrl) lines.push(`  obra_video: ${yamlQuote(project.obraVideoUrl)}`);
  if (project.coloquioVideoUrl) lines.push(`  coloquio_video: ${yamlQuote(project.coloquioVideoUrl)}`);
  if (project.proyectoPdfUrl) lines.push(`  proyecto_pdf: ${yamlQuote(project.proyectoPdfUrl)}`);
  if (project.partituraPdfUrl) lines.push(`  partitura_pdf: ${yamlQuote(project.partituraPdfUrl)}`);
  if (project.vlogUrl) lines.push(`  vlog: ${yamlQuote(project.vlogUrl)}`);
  if (project.repoUrl) lines.push(`  repo_bin: ${yamlQuote(project.repoUrl)}`);

  lines.push('etica_instrumental:');
  for (const dim of ETHICS_DIMENSIONS) {
    lines.push(`  ${dim}:`);
    lines.push('    tags:');
    if (tagsByDim[dim].length === 0) {
      lines.push('      []');
    } else {
      for (const slug of tagsByDim[dim]) {
        lines.push(`      - "[[etica/${slug}|${slug}]]"`);
      }
    }
  }

  const [m, o, a, i, e] = project.moaieVector;
  lines.push('moaie:');
  lines.push(`  vector: [${m}, ${o}, ${a}, ${i}, ${e}]`);
  lines.push(`  recursive: ${project.moaieRecursive ? 'true' : 'false'}`);
  lines.push(`  M: ${yamlQuote(project.moaieText.M || '')}`);
  lines.push(`  O: ${yamlQuote(project.moaieText.O || '')}`);
  lines.push(`  A: ${yamlQuote(project.moaieText.A || '')}`);
  lines.push(`  I: ${yamlQuote(project.moaieText.I || '')}`);
  lines.push(`  E: ${yamlQuote(project.moaieText.E || '')}`);

  lines.push('interface_profile:');
  for (const key of INTERFACE_PROFILE_KEYS) {
    lines.push(`  ${key}: ${project.interfaceProfile[key] ?? 0.5}`);
  }

  const flatTags = Array.from(new Set(['instrument', project.courseId, ...project.appliedTags.map((t) => t.slug)]));
  lines.push('tags:');
  for (const tag of flatTags) {
    lines.push(`  - ${yamlQuote(tag)}`);
  }

  lines.push(`publish: ${project.status === 'published' ? 'true' : 'false'}`);
  lines.push(`status: ${yamlQuote(project.status)}`);
  lines.push(`modified: ${yamlQuote((project.updatedAt || '').slice(0, 10) || new Date().toISOString().slice(0, 10))}`);

  return lines.join('\n');
}

export function buildInstrumentMarkdownNote(project: InstrumentProjectRecord): string {
  const yaml = buildInstrumentCanonicalYaml(project);
  const sections: string[] = [
    '---',
    yaml,
    '---',
    '',
    `# ${project.title}`,
    '',
    project.synopsis ? `> ${project.synopsis}\n` : '',
    project.description ? `## Presentación\n\n${project.description}\n` : '',
    '## Ética Instrumental (Tresch & Dolan)',
    '',
    `### 1. Disposición material\n\n${project.ethics.disposicion_material || '—'}\n`,
    `### 2. Modo de mediación\n\n${project.ethics.modo_mediacion || '—'}\n`,
    `### 3. Mapa de mediación\n\n${project.ethics.mapa_mediacion || '—'}\n`,
    `### 4. Teleología\n\n${project.ethics.teleologia || '—'}\n`,
    '## Modelo MOAIE',
    '',
    `- **Materiales (M · ${project.moaieVector[0]}):** ${project.moaieText.M || '—'}`,
    `- **Objeto (O · ${project.moaieVector[1]}):** ${project.moaieText.O || '—'}`,
    `- **Agente (A · ${project.moaieVector[2]}):** ${project.moaieText.A || '—'}`,
    `- **Interacción (I · ${project.moaieVector[3]}):** ${project.moaieText.I || '—'}`,
    `- **Entorno (E · ${project.moaieVector[4]}):** ${project.moaieText.E || '—'}`,
    '',
  ];
  if (project.acousticContent) {
    sections.push(`## Contenido acústico-organológico e hibridación\n\n${project.acousticContent}\n`);
  }
  if (project.aiAttribution) {
    sections.push(`## Atribución de IA\n\n${project.aiAttribution}\n`);
  }
  return sections.filter((s) => s !== undefined).join('\n');
}
