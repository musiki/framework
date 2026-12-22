import type {
  EthicsDimension,
  ExternalLinkItem,
  GalleryMediaItem,
  InterfaceProfileKey,
  ProjectStatus,
} from './types.ts';
import type { MoaieAxis } from '../instruments/projection.ts';

const R2_ROOT = 'https://pub-12ce3d72509b4cb0b5ee1cfa5fd46d20.r2.dev/instrumentos';
const R2_SEED_BASE = `${R2_ROOT}/2026`;

export type SeedEthicsTag = {
  slug: string;
  dimension: EthicsDimension;
  label: string;
  shortDef: string;
  definitionMd: string;
  exampleText: string;
  links: ExternalLinkItem[];
  obsidianPath: string | null;
};

export type SeedInstrumentProject = {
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
  ethics: Record<EthicsDimension, string>;
  tagAssignments: Array<{ slug: string; dimension: EthicsDimension; justification: string }>;
  moaieVector: [number, number, number, number, number];
  moaieText: Record<MoaieAxis, string>;
  moaieRecursive: boolean;
  interfaceProfile: Record<InterfaceProfileKey, number>;
  acousticContent: string;
  aiAttribution: string;
  featured: boolean;
  status: ProjectStatus;
};

export const SEED_ETHICS_TAGS: SeedEthicsTag[] = [
  // ── 1. DISPOSICIÓN MATERIAL ──────────────────────────────────────────
  {
    slug: 'acustico-modificado',
    dimension: 'disposicion_material',
    label: 'acústico modificado',
    shortDef: 'Cuerpo acústico preexistente intervenido o reacoplado sin destruir su resonancia constitutiva.',
    definitionMd:
      'En términos de **Tresch & Dolan (2013)**, conserva las partes necesarias del cuerpo vibratorio acústico (cuerdas, caja, campana o membrana) mientras introduce variaciones accesorias —sensores, fijaciones o suspensiones— que desplazan su campo de acción sin anular su comportamiento físico primario.',
    exampleText: 'Una cítara antigua de 15 cuerdas con afinación alterada a la que se adosa micrófono de contacto y brazalete con acelerómetro sin perforar su caja (CítaraLab).',
    links: [
      { label: 'Tresch & Dolan (2013) — Toward a New Organology', url: 'https://doi.org/10.1086/671381', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/acustico-modificado.md',
  },
  {
    slug: 'piezoelectrico',
    dimension: 'disposicion_material',
    label: 'piezoeléctrico',
    shortDef: 'Captación directa de vibración mecánica en sólidos mediante cristal o cerámica piezoeléctrica.',
    definitionMd:
      'Transductor de contacto que escucha la vibración estructural del sólido (metal, madera) en lugar del aire de la sala. Aísla acústicamente la fuente del entorno pero **rompe la transparencia** al revelar micro-roces inaudibles y filtrar según el nodo mecánico donde se fija.',
    exampleText: 'Piezoeléctrico en la base cerrada de la vaina de munición del TAM conectado vía caja directa para preservar graves (Reminiscencias).',
    links: [
      { label: 'Ellen Fullman — Long String Instrument', url: 'https://www.ellenfullman.com/', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/piezoelectrico.md',
  },
  {
    slug: 'esqueumorfismo',
    dimension: 'disposicion_material',
    label: 'esqueumorfismo',
    shortDef: 'Conservación formal y ergonómica de un artefacto histórico cuyas funciones técnicas fueron desplazadas.',
    definitionMd:
      'Retoma la memoria corporal y visual de un aparato reconocible (su carcasa, disco, tubo o perillas), tal como Tresch & Dolan analizan en la persistencia histórica de interfaces físicas y virtuales, pero reconfigura internamente su cadena de transducción para fines sonoros inéditos.',
    exampleText: 'Teléfono Entel de disco que mantiene intacta su apariencia doméstica mientras su auricular y cableado interno operan como instrumento electroacústico (Discófono).',
    links: [
      { label: 'Tresch & Dolan (2013), p. 279–280 (technostalgia & interfaces)', url: 'https://doi.org/10.1086/671381', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/esqueumorfismo.md',
  },
  {
    slug: 'transductor-invertido',
    dimension: 'disposicion_material',
    label: 'transductor invertido',
    shortDef: 'Inversión física del sentido energético de un componente (ej. un parlante operando como micrófono dinámico).',
    definitionMd:
      'Aprovecha la reversibilidad electromagnética de bobinas o cristales para invertir entrada y salida. Esa inversión imprime una firma espectral estrecha y no neutral propia del componente reciclado.',
    exampleText: 'El parlante receptor del tubo telefónico Entel reconectado a un plug de 1/4" como micrófono dinámico pasivo con coloración telefónica (Discófono).',
    links: [
      { label: 'Nicolas Collins — Handmade Electronic Music', url: 'https://www.nicolascollins.com/handmade.htm', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/transductor-invertido.md',
  },
  {
    slug: 'no-teclado',
    dimension: 'disposicion_material',
    label: 'no-teclado',
    shortDef: 'Rechazo deliberado de la interfaz cromática de teclas en favor de topologías gestuales alternativas.',
    definitionMd:
      'Siguiendo la crítica de **Don Buchla** citada por Tresch & Dolan (2013, p. 287) —*"un teclado es dictatorial"*—, designa instrumentos cuya disposición material evita la grilla temperada de 12 notas para habilitar gestos continuos, espaciales, percusivos o lúdicos.',
    exampleText: 'Control mediante inclinación del brazo con acelerómetro, cuerdas sin afinación estándar y joysticks en lugar de teclado cromático (CítaraLab).',
    links: [
      { label: 'Pinch & Trocco (2002) — Analog Days (Buchla vs. Moog)', url: 'https://www.hup.harvard.edu/books/9780674016170', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/no-teclado.md',
  },
  {
    slug: 'embebido-sensores',
    dimension: 'disposicion_material',
    label: 'embebido / sensores',
    shortDef: 'Integración de microcontroladores o sensores inerciales/móviles adheridos al cuerpo del instrumento.',
    definitionMd:
      'Extiende la disposición material acoplando acelerómetros, giroscopios, ESP32/Arduino o smartphones como prótesis sensoriales que traducen postura y movimiento espacial en flujos de control (OSC/MIDI).',
    exampleText: 'Smartphone Android con Sensors2OSC sujeto mediante brazalete a la caja de la cítara para capturar inclinación y rotación del brazo (CítaraLab).',
    links: [
      { label: 'Sensors2OSC', url: 'https://sensors2.org/osc/', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/embebido-sensores.md',
  },
  {
    slug: 'sintesis-algoritmica',
    dimension: 'disposicion_material',
    label: 'síntesis algorítmica / software',
    shortDef: 'Entornos de programación DSP o motores web (Pure Data, Max/MSP, GEM, Mozilla Hubs) como materia vibratoria y espacial.',
    definitionMd:
      'El código en tiempo real, los patches de audio/video y los motores 3D actúan como sustancia constructiva primaria: definen osciladores, agentes emergentes (Boids), filtros y geometrías acústicas virtuales con la misma agencia material que la madera o el metal.',
    exampleText: 'Patch de Pure Data + GEM con 4 Boids en Calinco (2015) o arquitectura 3D espacializada en Mozilla Hubs en /noclip (2020).',
    links: [
      { label: 'Pure Data (Pd)', url: 'https://puredata.info/', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/sintesis-algoritmica.md',
  },

  // ── 2. MODO DE MEDIACIÓN ─────────────────────────────────────────────
  {
    slug: 'tangible',
    dimension: 'modo_mediacion',
    label: 'tangible',
    shortDef: 'Mediación con contacto físico directo y resistencia háptica entre cuerpo e instrumento.',
    definitionMd:
      'El ejecutante recibe retroalimentación mecánica inmediata (vibración, peso, fricción, rebote) del cuerpo material del instrumento, estableciendo un circuito sensoriomotor cerrado.',
    exampleText: 'Golpe, roce y apagado manual directo sobre la vaina metálica suspendida (Reminiscencias) o pulsación/percusión sobre la cítara (CítaraLab).',
    links: [],
    obsidianPath: 'public/etica/tangible.md',
  },
  {
    slug: 'intangible',
    dimension: 'modo_mediacion',
    label: 'intangible',
    shortDef: 'Mediación sin resistencia mecánica acústica directa: gestos en el aire, campos, luz o capas proyectadas.',
    definitionMd:
      'La acción opera sobre flujos informacionales, sensores inerciales en el espacio, proyecciones lumínicas o algoritmos donde el cuerpo no empuja directamente al resonador acústico.',
    exampleText: 'Inclinación espacial del brazo en el aire leída por acelerómetro o superposición fantasmal de cuerpos proyectados en video (CítaraLab, Reminiscencias).',
    links: [],
    obsidianPath: 'public/etica/intangible.md',
  },
  {
    slug: 'rasgado',
    dimension: 'modo_mediacion',
    label: 'rasgado / pulsado',
    shortDef: 'Excitación por tracción y liberación de cuerdas o superficies rugosas con dedos, uñas o plectros.',
    definitionMd:
      'Modo clásico y extendido de excitación impulsiva o friccionada donde el ataque digital o con anillos/uñas inyecta energía de banda ancha al resonador.',
    exampleText: 'Cuerda pulsada con índice y raspado con anillos/uñas sobre cítara o metal (CítaraLab, Reminiscencias).',
    links: [],
    obsidianPath: 'public/etica/rasgado.md',
  },
  {
    slug: 'percutido',
    dimension: 'modo_mediacion',
    label: 'percutido',
    shortDef: 'Excitación por impacto de baquetas, mazas, dedos o cuerpos sólidos que desatan modos propios de vibración.',
    definitionMd:
      'El gesto se concentra en el instante, zona y dureza del impacto; tras el golpe, el cuerpo resonante continúa evolucionando según su propia inercia física.',
    exampleText: 'Percusión con baquetas de madera/fieltro y anillos sobre distintas zonas de la vaina del TAM (Reminiscencias).',
    links: [],
    obsidianPath: 'public/etica/percutido.md',
  },
  {
    slug: 'modulante-opaco',
    dimension: 'modo_mediacion',
    label: 'modulante / no-transparente',
    shortDef: 'El instrumento no transmite neutralmente la entrada: impone su propia coloración, artefactos y demoras.',
    definitionMd:
      'Opuesto al ideal decimonónico de la *"objetividad mecánica"* o transparencia (Tresch & Dolan 2013, p. 290). El dispositivo filtra, distorsiona, retrasa o reescribe activamente el impulso recibido, volviendo audible su propia materialidad.',
    exampleText: 'El tubo telefónico recorta el espectro vocal y añade distorsión antes de la acumulación temporal del delay en Max/MSP (Discófono).',
    links: [
      { label: 'Tresch & Dolan (2013), p. 290 (transparencia vs. artefactos)', url: 'https://doi.org/10.1086/671381', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/modulante-opaco.md',
  },
  {
    slug: 'invisible-ambiguo',
    dimension: 'modo_mediacion',
    label: 'visibilidad ambigua',
    shortDef: 'Tensión deliberada entre lo que se ve en escena y el origen real del sonido escuchado.',
    definitionMd:
      'Tresch & Dolan (p. 284, 297) sitúan la visibilidad como eje clave del modo de mediación (del foso oculto de Bayreuth a la pirámide hipervisible de Daft Punk). La visibilidad ambigua expone todos los cuerpos a la vista pero disloca la causalidad perceptual entre gesto presente y huella grabada.',
    exampleText: 'Intérpretes en vivo vestidos de negro superpuestos exactamente con sus propios videos pregrabados sobre la misma vaina: el público no distingue qué golpe ocurre ahora y cuál es recuerdo (Reminiscencias).',
    links: [],
    obsidianPath: 'public/etica/invisible-ambiguo.md',
  },
  {
    slug: 'danza-de-agencia',
    dimension: 'modo_mediacion',
    label: 'danza de agencia (recíproca)',
    shortDef: 'Negociación activa donde ni el humano domina del todo al instrumento ni el instrumento actúa solo.',
    definitionMd:
      'Concepto que Tresch & Dolan (p. 290) retoman de Herschel, Humboldt y Andrew Pickering (*mangle of practice*): el instrumento responde pero también resiste, oscila por su cuenta o impone condiciones a las que el intérprete debe adaptarse en tiempo real.',
    exampleText: 'La vaina suspendida gira y oscila libremente tras cada golpe escapando al control total del ejecutante; o el videojuego de CítaraLab exige consignas mientras los intérpretes deciden alturas y gestos.',
    links: [
      { label: 'Pickering (1995) — The Mangle of Practice', url: 'https://press.uchicago.edu/ucp/books/book/chicago/M/bo3642073.html', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/danza-de-agencia.md',
  },
  {
    slug: 'intersubjetivo',
    dimension: 'modo_mediacion',
    label: 'intersubjetivo / agencia distribuida',
    shortDef: 'Un único instrumento que exige múltiples intérpretes con roles diferenciados e interdependientes.',
    definitionMd:
      'Como en los turnos e indicios del jazz analizados por Tresch & Dolan (p. 291), la agencia no reside en un solista soberano sino en el acoplamiento obligatorio entre varios ejecutantes humanos (y operadores de señal/imagen) donde ninguno puede hacer sonar el sistema completo en soledad.',
    exampleText: 'Tres intérpretes acoplados en Discófono (voz/tubo, delay en Max, mixer de video analógico) o cuatro roles asimétricos en CítaraLab (Cítara-Man, Recorder, Helper, Effects-Enhancer).',
    links: [],
    obsidianPath: 'public/etica/intersubjetivo.md',
  },
  {
    slug: 'gamestrument',
    dimension: 'modo_mediacion',
    label: 'gamestrument',
    shortDef: 'Neologismo: instrumento musical cuyas posibilidades de ejecución están gobernadas por reglas y mecánicas de videojuego.',
    definitionMd:
      'Categoría acuñada en **Instrumento II (UNTREF, 2026)** por el grupo creador de *CítaraLab*. Define un sistema híbrido donde un motor de videojuego no es mera visualización decorativa, sino parte constitutiva de la mediación instrumental: impone misiones, umbrales de ataque, estados espaciales (habitaciones/bancos) y riesgo real de victoria o fallo del experimento sonoro.',
    exampleText: 'CítaraLab: cítara + acelerómetro + Max/MSP + Godot 4.7, donde fallar una ventana de grabación o mover otro fader hace perder la partida.',
    links: [
      { label: 'Coloquio CítaraLab (YouTube)', url: 'https://youtu.be/Q8HQ07mjnEY', kind: 'youtube' },
    ],
    obsidianPath: 'public/etica/gamestrument.md',
  },
  {
    slug: 'voz-extendida',
    dimension: 'modo_mediacion',
    label: 'voz extendida / transducción vocal',
    shortDef: 'La voz humana operada como señal de control, excitador o materia transducida mediante micrófonos DIY y DSP.',
    definitionMd:
      'Desplaza la emisión vocal de su rol lírico o semántico habitual para acoplarla directamente a detectores de altura/envolvente (`fiddle~`, `env~`), micrófonos electret construidos en clase o cadenas de procesamiento colectivo en tiempo real.',
    exampleText: 'Tres cantantes emitiendo una "A" sinusoidal para fundirse como un Boid más en Calinco (2015), o cuarteto alternando habla narrativa, acento silábico y canto canónico en Con los ojos bien cerrados (2015).',
    links: [],
    obsidianPath: 'public/etica/voz-extendida.md',
  },
  {
    slug: 'agentes-autonomos',
    dimension: 'modo_mediacion',
    label: 'agentes autónomos / enjambre',
    shortDef: 'Entidades algorítmicas (Boids, fantasmas sonoros, autómatas) que exhiben comportamiento propio y negocian la agencia con el intérprete.',
    definitionMd:
      'Introduce procesos con iniciativa o aleatoriedad controlada que no obedecen linealmente al gesto humano: el ejecutante atrae, repele, habilita o sigue a agentes sintéticos cuya conducta colectiva genera resultados emergentes.',
    exampleText: 'Bandada de 4 Boids en Calinco (Emanuel Juliá, 2015) o fantasmas sonoros con coreografía autónoma en /noclip (Lautaro Lovotti, 2020).',
    links: [
      { label: 'Craig Reynolds (1987) — Boids', url: 'https://www.red3d.com/cwr/boids/', kind: 'reference' },
    ],
    obsidianPath: 'public/etica/agentes-autonomos.md',
  },

  // ── 3. MAPA DE MEDIACIÓN ─────────────────────────────────────────────
  {
    slug: 'hibridacion-escenica',
    dimension: 'mapa_mediacion',
    label: 'hibridación escénica',
    shortDef: 'Dos o más cadenas instrumentales sin cableado de control entre sí que se hibridan en el espacio, la luz y la escucha del público.',
    definitionMd:
      'En lugar de mapear eléctricamente sensores de A hacia parámetros de B, el mapa de mediaciones articula subsistemas paralelos mediante la puesta en escena (iluminación, vestuario, posición espacial y partitura temporal compartida), delegando la síntesis final al aire de la sala y a la percepción del oyente.',
    exampleText: 'En Reminiscencias, la cadena piezo→pedales→Ableton y la cadena teclado→Max/Jitter→proyector no se controlan entre sí: convergen sobre las sábanas blancas y los monitores.',
    links: [],
    obsidianPath: 'public/etica/hibridacion-escenica.md',
  },
  {
    slug: 'partitura-procedural',
    dimension: 'mapa_mediacion',
    label: 'partitura procedural',
    shortDef: 'Sistema notacional generado algorítmicamente en tiempo real según estados y reglas de ejecución.',
    definitionMd:
      'Reemplaza la partitura fija en papel por un generador de instrucciones en pantalla que evalúa el cumplimiento de cada gesto para habilitar el siguiente, articulando notación, software y ensamble como un sistema experimental reglado.',
    exampleText: 'Generador de consignas en Godot 4.7 para los cuatro roles (CM, CR, CH, EE) con cronómetro de 3 minutos e historial de aciertos/fallos (CítaraLab).',
    links: [],
    obsidianPath: 'public/etica/partitura-procedural.md',
  },
  {
    slug: 'memoria-pregrabada',
    dimension: 'mapa_mediacion',
    label: 'memoria pregrabada en escena',
    shortDef: 'Incorporación de registros audiovisuales previos del propio instrumento e intérpretes como agentes activos del ensamble.',
    definitionMd:
      'Extiende temporalmente el mapa de mediación haciendo coexistir acciones pasadas (reproducidas a velocidad normal, alterada o en reversa) con acciones presentes en el mismo espacio físico.',
    exampleText: 'Nueve videos en Jitter (normales, ×0.5, ×2 y reversa) superpuestos por multiplicación sobre fondo blanco alrededor de la vaina real (Reminiscencias).',
    links: [],
    obsidianPath: 'public/etica/memoria-pregrabada.md',
  },
  {
    slug: 'video-analogico',
    dimension: 'mapa_mediacion',
    label: 'video analógico en vivo',
    shortDef: 'Cadena visual de señal compuesta (reproductor DVD, cámara, mixer de video hardware) operada performáticamente.',
    definitionMd:
      'Integra equipamiento audiovisual físico fuera de la computadora dentro del mapa de mediación, tratando brillo, contraste y nitidez con la misma inmediatez táctica que un pedal o sintetizador.',
    exampleText: 'Reproductor de DVD enviando señal analógica a un mixer de video operado a perillas por el tercer intérprete junto al teléfono Entel (Discófono).',
    links: [],
    obsidianPath: 'public/etica/video-analogico.md',
  },
  {
    slug: 'red-osc-midi',
    dimension: 'mapa_mediacion',
    label: 'red local OSC / MIDI / Spout',
    shortDef: 'Orquestación de múltiples programas y periféricos interconectados por protocolos de control y video en tiempo real.',
    definitionMd:
      'Equivalente contemporáneo a los sistemas de laboratorio en red descritos por Tresch & Dolan (p. 280, 294): coordina sensores móviles, motores gráficos, DSP de audio y controladores físicos en una topología distribuida.',
    exampleText: 'Comunicación simultánea Sensors2OSC (Android) + 2 joysticks USB + controlador MIDI + Max/MSP 8.2 + Godot 4.7 vía OSC y Spout (CítaraLab).',
    links: [],
    obsidianPath: 'public/etica/red-osc-midi.md',
  },
  {
    slug: 'espacio-virtual',
    dimension: 'mapa_mediacion',
    label: 'entorno virtual navegable',
    shortDef: 'Arquitectura digital 3D (WebXR / Mozilla Hubs) donde la posición y trayectoria del oyente-avatar conforman el mapa de mezcla.',
    definitionMd:
      'Desplaza la sala de conciertos hacia un espacio virtual multiusuario o inmersivo: la geometría del lugar, las distancias relativas y el desplazamiento libre del espectador reemplazan la consola frontal fija.',
    exampleText: 'Réplica digital a escala de la casa del compositor en Mozilla Hubs recorrida en primera persona (/noclip, 2020).',
    links: [
      { label: '/noclip (YouTube)', url: 'https://youtu.be/mvy89-0JoNE', kind: 'youtube' },
    ],
    obsidianPath: 'public/etica/espacio-virtual.md',
  },

  // ── 4. TELEOLOGÍA ────────────────────────────────────────────────────
  {
    slug: 'resignificacion-belica',
    dimension: 'teleologia',
    label: 'resignificación bélica',
    shortDef: 'Desvío ético y estético de un artefacto militar hacia la escucha, la memoria colectiva y la reflexión.',
    definitionMd:
      'Invierte de modo explícito el *telos* destructivo de un objeto fabricado para la guerra (simétrico inverso del *shakuhachi* usado como arma en Tresch & Dolan, p. 294): convierte el desecho balístico en campana resonante para elaborar colectivamente la memoria del conflicto y la pérdida.',
    exampleText: 'Vaina servida de munición del Tanque Argentino Mediano (TAM) transformada de contenedor de proyectil a campana electroacústica de la memoria (Reminiscencias).',
    links: [
      { label: 'Obra Instrumento: Reminiscencias (YouTube)', url: 'https://youtu.be/inhW-9iC2x0', kind: 'youtube' },
    ],
    obsidianPath: 'public/etica/resignificacion-belica.md',
  },
  {
    slug: 'desplazamiento-funcional',
    dimension: 'teleologia',
    label: 'desplazamiento funcional',
    shortDef: 'Reorientación de una tecnología cotidiana o en desuso desde su utilidad comunicativa/industrial hacia la exploración poética.',
    definitionMd:
      'Como los desplazamientos históricos del órgano o del astrolabio trazados por Tresch & Dolan (p. 295), toma un aparato diseñado para la comunicación utilitaria y desvía su *telos* hacia la producción tímbrica y temporal sin nostalgia meramente imitativa.',
    exampleText: 'Desplazar un teléfono Entel de la comunicación interpersonal a la construcción de texturas polirrítmicas y densidades mediante su coloración y delay (Discófono).',
    links: [
      { label: 'Discofonía ~ Obra para Discófono (YouTube)', url: 'https://youtu.be/wFqsqv713r0', kind: 'youtube' },
    ],
    obsidianPath: 'public/etica/desplazamiento-funcional.md',
  },
  {
    slug: 'ludico-colectivo',
    dimension: 'teleologia',
    label: 'lúdico-colectivo',
    shortDef: 'El encuentro grupal, el juego cooperativo y el riesgo compartido como fin constitutivo del instrumento.',
    definitionMd:
      'Sitúa el *telos* del instrumento en la experiencia social del juego cooperativo: ganar o perder juntos obliga a una escucha mutua aguda y problematiza la libertad de decisión individual frente a sistemas reglados.',
    exampleText: 'La doble partida de CítaraLab (fracaso deliberado seguido de victoria cooperativa entre cuatro jugadores) como interrogación lúdica sobre agencia y reglas.',
    links: [],
    obsidianPath: 'public/etica/ludico-colectivo.md',
  },
  {
    slug: 'critica-de-agencia',
    dimension: 'teleologia',
    label: 'crítica de la agencia',
    shortDef: 'Interrogación estética sobre hasta qué punto nuestras decisiones son propias cuando un aparato o protocolo las orienta.',
    definitionMd:
      'Retoma la pregunta de Thoreau y Mumford citada por Tresch & Dolan (p. 283 —*"no viajamos sobre el ferrocarril, él viaja sobre nosotros"*): la obra-instrumento pone en escena la tensión política entre autonomía humana e instrucción algorítmica.',
    exampleText: 'CítaraLab pregunta explícitamente hasta qué punto son propias las elecciones musicales cuando un sistema externo dicta las misiones para sobrevivir la partida.',
    links: [],
    obsidianPath: 'public/etica/critica-de-agencia.md',
  },
  {
    slug: 'escucha-situada',
    dimension: 'teleologia',
    label: 'escucha situada / espacial',
    shortDef: 'El telos prioriza la experiencia perceptiva situada: recorrer un entorno, habitar la incertidumbre y co-componer desde la posición de escucha.',
    definitionMd:
      'Sitúa la finalidad del instrumento en la relación ecológica entre cuerpo, arquitectura (física o virtual) y atención: cada oyente construye una versión irrepetible de la obra según su plan de permanencia o deriva.',
    exampleText: 'Elegir quedarse estático en un ambiente, seguir a un fantasma sonoro o vagar improvisativamente por la casa virtual de /noclip (2020).',
    links: [],
    obsidianPath: 'public/etica/escucha-situada.md',
  },
];

export const SEED_PROJECTS: SeedInstrumentProject[] = [
  {
    slug: 'reminiscencias',
    title: 'Reminiscencias',
    workTitle: 'Reminiscencias',
    aliases: [],
    synopsis:
      'Obra-instrumento construida sobre una vaina metálica de munición del Tanque Argentino Mediano (TAM) suspendida como campana piezoeléctrica, en diálogo escénico con proyecciones superpuestas de sus propios intérpretes desde el pasado.',
    description:
      'Reminiscencias es una obra-instrumento construida a partir de una vaina metálica de munición del Tanque Argentino Mediano (TAM). La vaina cuelga de un sistema de nudos con cuerdas que la deja vibrar libremente: se toca golpeándola, rozándola o raspándola con baquetas, dedos o anillos, mientras un transductor piezoeléctrico en su base envía la vibración a una cadena de pedales de efecto y Ableton Live.\n\nA esa vaina presente se le suma su recuerdo: un operador dispara en Max/Jitter nueve variaciones de videos pregrabados en la misma escena e iluminación (normales, en reversa y a velocidad ×0,5 / ×2), superpuestos por multiplicación sobre fondo blanco para que cuerpos pasados y presentes convivan de forma indistinguible alrededor del mismo objeto.',
    courseId: 'i2',
    year: 2026,
    cohortGroup: 'G02',
    family: 'Campana metálica híbrida / Percusión electroacústica escénica',
    sachsHornbostel: '111.242.1 — Vasos percutidos individuales (campana tubular suspendida) + 53 (electroacústico/audiovisual)',
    teachers: ['Luciano Azzigotti', 'Agustín Salzano', 'Emanuel Juliá'],
    memberNames: ['Lorenzo Lobosco', 'Joaquín Tilio', 'Augusto Chikiar', 'Bautista Krause'],
    heroImageUrl: `${R2_SEED_BASE}/g02-reminiscencias/poster.jpg`,
    heroVideoUrl: `${R2_SEED_BASE}/g02-reminiscencias/hero-loop.mp4`,
    obraVideoUrl: 'https://youtu.be/inhW-9iC2x0',
    coloquioVideoUrl: 'https://youtu.be/inhW-9iC2x0',
    gallery: [
      {
        url: `${R2_SEED_BASE}/g02-reminiscencias/poster.jpg`,
        type: 'image',
        caption: 'Vaina del TAM suspendida libremente sobre fondo blanco con pedalera de efectos en escena.',
      },
      {
        url: `${R2_SEED_BASE}/g02-reminiscencias/diagrama-hibridacion.jpg`,
        type: 'image',
        caption: 'Diagrama de hibridación escénica: Cadena 1 (vaina en vivo) y Cadena 2 (videos en Max/Jitter).',
      },
      {
        url: `${R2_SEED_BASE}/g02-reminiscencias/partitura-referencias.jpg`,
        type: 'image',
        caption: 'Hoja de referencias simbólicas de la partitura (baquetas, anillos, pedales y teclas Q–P).',
      },
    ],
    proyectoPdfUrl: `${R2_SEED_BASE}/g02-reminiscencias/proyecto.pdf`,
    partituraPdfUrl: `${R2_SEED_BASE}/g02-reminiscencias/partitura.pdf`,
    vlogUrl: '',
    repoUrl: `${R2_SEED_BASE}/g02-reminiscencias/bin-patches.zip`,
    links: [
      { label: 'Obra / Registro en YouTube', url: 'https://youtu.be/inhW-9iC2x0', kind: 'youtube' },
      { label: 'Informe de Proyecto (PDF)', url: `${R2_SEED_BASE}/g02-reminiscencias/proyecto.pdf`, kind: 'pdf' },
      { label: 'Partitura completa (Indicaciones + Referencias + 4 partes)', url: `${R2_SEED_BASE}/g02-reminiscencias/partitura.pdf`, kind: 'pdf' },
      { label: 'Patch Max/Jitter (_bin)', url: `${R2_SEED_BASE}/g02-reminiscencias/bin-patches.zip`, kind: 'patch' },
    ],
    ethics: {
      disposicion_material:
        'Dos cadenas independientes que convergen en escena: (1) Vaina metálica hueca del TAM (56 cm × 12 cm, abierta en boca y cerrada en base) suspendida con nudos de cuerda, percutida/rozada con baquetas de fieltro, dedos y anillos; piezoeléctrico en la base + caja directa + pedalera (reverb, delay, bitcrusher, ring modulator, fuzz) + placa de audio y Ableton Live. (2) Nueve videos pregrabados en cámara fija (640×360, 30 fps) disparados y superpuestos por multiplicación en Max/Jitter (teclas Q–P con opción de loop y fundidos) hacia proyector sobre sábanas blancas y vestuario negro.',
      modo_mediacion:
        'El gesto actúa simultáneamente en la materia (golpe, roce, raspado, apagado manual) y en la señal (pedales en tiempo real). El piezo rompe la transparencia: escucha el metal y no el aire, amplificando micro-roces inaudibles mientras la vaina gira y oscila con agencia propia tras cada impacto. La mediación es intersubjetiva y de visibilidad ambigua: tres intérpretes se turnan en la vaina mientras un cuarto "toca a los intérpretes grabados" desde el teclado, impidiendo al público distinguir con certeza presente y pasado.',
      mapa_mediacion:
        'Se inscribe en el cruce entre campanas/gongs metálicos inarmónicos, electroacústica experimental, videoarte escénico y memoria histórica argentina (munición de fabricación nacional del TAM). La partitura en cuatro monogramas (Intérpretes 1–3 y Operador) fija la coreografía espacial y temporal guiada por duraciones de extinción y repeticiones del delay.',
      teleologia:
        'Resignificar un objeto fabricado para la guerra —cuyo primer fin fue contener la carga de un proyectil y su segundo quedar como desecho— otorgándole un tercer fin: ser escuchado. Perceptivamente, busca colocar al público en la estructura misma de un recuerdo traumático o flashback, donde lo ocurrido irrumpe sin poder separarse del presente.',
    },
    tagAssignments: [
      { slug: 'piezoelectrico', dimension: 'disposicion_material', justification: 'Piezo en la base cerrada de la vaina con caja directa para preservar graves y aislar la sala.' },
      { slug: 'no-teclado', dimension: 'disposicion_material', justification: 'Superficie tubular suspendida excitada por zonas de contacto; el teclado QWERTY opera solo como disparador escénico de memorias.' },
      { slug: 'tangible', dimension: 'modo_mediacion', justification: 'Percusión, roce con anillos y apagado manual directo sobre el bronce/acero de la vaina.' },
      { slug: 'intangible', dimension: 'modo_mediacion', justification: 'Superposición fantasmagórica de dobles proyectados que suenan sin cuerpo presente.' },
      { slug: 'percutido', dimension: 'modo_mediacion', justification: 'Ataques con baqueta de madera, baqueta de fieltro y anillos según zona de la campana.' },
      { slug: 'rasgado', dimension: 'modo_mediacion', justification: 'Raspado y fricción metálica amplificados de forma hiperreal por el piezoeléctrico.' },
      { slug: 'modulante-opaco', dimension: 'modo_mediacion', justification: 'El piezo y la cadena de fuzz/ring-mod/delay rompen deliberadamente la transparencia acústica.' },
      { slug: 'invisible-ambiguo', dimension: 'modo_mediacion', justification: 'Todo ocurre a la vista, pero la coincidencia exacta entre escena viva y filmada vuelve indecidible la fuente.' },
      { slug: 'danza-de-agencia', dimension: 'modo_mediacion', justification: 'La vaina suspendida gira y oscila libremente tras cada golpe, modificando su radiación fuera del control total.' },
      { slug: 'intersubjetivo', dimension: 'modo_mediacion', justification: 'Turnos escénicos entre tres ejecutantes en vivo, el operador de memoria y sus versiones pasadas.' },
      { slug: 'hibridacion-escenica', dimension: 'mapa_mediacion', justification: 'Las cadenas de la vaina y de los videos no se cablean entre sí: se hibridan en el aire, la luz y la escucha.' },
      { slug: 'memoria-pregrabada', dimension: 'mapa_mediacion', justification: 'Nueve variaciones temporales (normal, reversa, ×0.5, ×2) de los propios intérpretes sumadas en Jitter.' },
      { slug: 'resignificacion-belica', dimension: 'teleologia', justification: 'Desvío ético de una vaina de munición del TAM hacia la empatía y la memoria colectiva.' },
    ],
    moaieVector: [0.9, 0.85, 0.82, 0.8, 0.92],
    moaieText: {
      M: 'Vaina metálica del TAM; cuerdas y nudos; baquetas de fieltro, dedos y anillos; piezo y caja directa; pedalera de efectos; placa de audio; computadora con Ableton Live y Max; proyector; monitores; sábanas blancas, vestuario negro y videos como material fijado.',
      O: 'La obra-instrumento completa: la vaina suspendida y amplificada más su doble proyectado. La vaina es el centro material, pero el objeto es el sistema escénico-sonoro.',
      A: 'Los tres intérpretes que tocan la vaina y sus pedales, el operador que dispara los videos, la propia vaina que oscila libremente y los intérpretes grabados que actúan desde el pasado.',
      I: 'Golpear, rozar, raspar y apagar la vaina; pisar pedales y modular parámetros en vivo; disparar, superponer en loop y retirar videos con las teclas Q–P siguiendo los monogramas de la partitura.',
      E: 'Sala oscurecida con fondo de sábanas blancas, proyección frontal coincidente y monitores en muestra de música experimental; el público integra el entorno al intentar discernir vivo y recuerdo.',
    },
    moaieRecursive: true,
    interfaceProfile: {
      affordance: 0.76,
      liveness: 0.68,
      playability: 0.74,
      learnability: 0.68,
      situatedness: 0.94,
      mediality: 0.58,
      mapping: 0.66,
      sensorimotor_scheme: 0.46,
      ergonomics: 0.28,
      expressivity: 0.86,
    },
    acousticContent:
      'Por su geometría hueca, cerrada en un extremo y suspendida desde el vértice con cuerda desacoplada, la vaina del TAM opera acústicamente como una campana tubular de espectro inarmónico y decaimiento prolongado. El piezo en la base capta selectivamente los modos con movimiento en ese nodo sin acoplar el aire de la sala, pasando por caja directa de alta impedancia.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
  {
    slug: 'discofono',
    title: 'Discófono',
    workTitle: 'Discofonía',
    aliases: [],
    synopsis:
      'Teléfono Entel de disco restaurado y resignificado cuyo parlante opera invertido como micrófono dinámico filtrando la voz, articulado en vivo por tres intérpretes con delay en Max/MSP y video analógico procesado por hardware.',
    description:
      'El Discófono es un instrumento híbrido construido a partir de un teléfono analógico Entel de disco antiguo modificado para captar y transformar fuentes acústicas. El parlante del tubo telefónico se reutiliza en sentido inverso como micrófono dinámico pasivo, imprimiendo su respuesta en frecuencia acotada y leve saturación característica.\n\nSu ejecución distribuye la agencia entre tres intérpretes: producción vocal sobre el auricular, transformación temporal mediante delay en Max/MSP y alteración en vivo de video analógico (desde reproductor de DVD hacia mixer de video hardware y proyector).',
    courseId: 'i2',
    year: 2026,
    cohortGroup: 'G03',
    family: 'Instrumento híbrido esqueumórfico / Procesador electroacústico-visual',
    sachsHornbostel: '53 — Instrumento electroacústico híbrido con transductor electromagnético invertido y cadena de video analógico',
    teachers: ['Luciano Azzigotti', 'Agustín Salzano', 'Emanuel Juliá'],
    memberNames: ['Aluhe Nieves Ferreira', 'Ulises Costa Di Pacce', 'Lucio Baronetto'],
    heroImageUrl: `${R2_SEED_BASE}/g03-discofono/poster.jpg`,
    heroVideoUrl: `${R2_SEED_BASE}/g03-discofono/hero-loop.mp4`,
    obraVideoUrl: 'https://youtu.be/wFqsqv713r0',
    coloquioVideoUrl: `${R2_SEED_BASE}/g03-discofono/coloquio.mp4`,
    gallery: [
      {
        url: `${R2_SEED_BASE}/g03-discofono/poster.jpg`,
        type: 'image',
        caption: 'Fotograma de Discofonía: el teléfono Entel de disco sobre texturas de video analógico.',
      },
      {
        url: `${R2_SEED_BASE}/g03-discofono/ficha-discofono.jpg`,
        type: 'image',
        caption: 'Disposición material y presentación del Discófono restaurado con salida plug de 1/4".',
      },
      {
        url: `${R2_SEED_BASE}/g03-discofono/partitura-preview.jpg`,
        type: 'image',
        caption: 'Partitura coordinada para los tres roles de interpretación de Discofonía.',
      },
    ],
    proyectoPdfUrl: `${R2_SEED_BASE}/g03-discofono/proyecto.pdf`,
    partituraPdfUrl: `${R2_SEED_BASE}/g03-discofono/partitura.pdf`,
    vlogUrl: '',
    repoUrl: `${R2_SEED_BASE}/g03-discofono/bin-patches.zip`,
    links: [
      { label: 'Obra: Discofonía en YouTube', url: 'https://youtu.be/wFqsqv713r0', kind: 'youtube' },
      { label: 'Coloquio completo (Video MP4)', url: `${R2_SEED_BASE}/g03-discofono/coloquio.mp4`, kind: 'other' },
      { label: 'Informe de Proyecto (PDF)', url: `${R2_SEED_BASE}/g03-discofono/proyecto.pdf`, kind: 'pdf' },
      { label: 'Partitura (PDF)', url: `${R2_SEED_BASE}/g03-discofono/partitura.pdf`, kind: 'pdf' },
      { label: 'Patches Max/MSP V1/V2 + Audio (_bin)', url: `${R2_SEED_BASE}/g03-discofono/bin-patches.zip`, kind: 'patch' },
    ],
    ethics: {
      disposicion_material:
        'Compuesto por un teléfono Entel de disco restaurado cuyo cableado interno reconecta el parlante del auricular directo a un plug de 1/4" (desconectando micrófono de carbón y campana originales), interfaz de audio, computadora con Max/MSP, mouse, reproductor de DVD con clips en pendrive, mixer de video analógico y proyector. Exteriormente conserva intacta la fisonomía de un teléfono convencional.',
      modo_mediacion:
        'Requiere tres intérpretes con distintos grados de distancia sobre la señal: el primero recita e interactúa físicamente con el auricular, el segundo interviene la señal ya filtrada operando activación, tiempo y realimentación del delay en Max/MSP, y el tercero acciona perillas de brillo, nitidez, contraste y corte en el mixer de video. La agencia se reparte entre gestos vocales, coloración electromagnética del tubo y acumulación digital.',
      mapa_mediacion:
        'A diferencia de un instrumento autónomo, el Discófono necesita acoplarse simbióticamente a una fuente acústica externa (aquí la voz, extensible a guitarra u otros cuerpos) para intervenir su articulación. Vincula tecnología de telecomunicaciones domésticas del siglo XX, procesamiento electroacústico en Max/MSP y cadena de video analógico proyectada sobre el espacio escénico.',
      teleologia:
        'Explorar el esqueumorfismo y el desplazamiento funcional: conservar la identidad material, táctil y la memoria cultural de uso de un teléfono antiguo, pero desviar su finalidad comunicativa hacia la construcción de ritmos, ecos densos y texturas tímbricas propiamente musicales sin limitarse a la mímesis nostálgica.',
    },
    tagAssignments: [
      { slug: 'esqueumorfismo', dimension: 'disposicion_material', justification: 'Conserva íntegra la apariencia, el disco y el tubo del teléfono Entel desplazando su función interna.' },
      { slug: 'transductor-invertido', dimension: 'disposicion_material', justification: 'El parlante receptor del tubo opera en sentido inverso como micrófono dinámico sin alimentación.' },
      { slug: 'tangible', dimension: 'modo_mediacion', justification: 'Manipulación directa del tubo telefónico, disco y perillas físicas del mixer analógico.' },
      { slug: 'modulante-opaco', dimension: 'modo_mediacion', justification: 'Respuesta en frecuencia estrecha, saturación telefónica y retroalimentación temporal de delay.' },
      { slug: 'intersubjetivo', dimension: 'modo_mediacion', justification: 'Ejecución distribuida obligatoriamente entre tres intérpretes (voz/tubo, Max/MSP y mixer de video).' },
      { slug: 'video-analogico', dimension: 'mapa_mediacion', justification: 'Reproductor de DVD enviando video compuesto a un mixer de hardware intervenido en vivo.' },
      { slug: 'desplazamiento-funcional', dimension: 'teleologia', justification: 'Resignificación de un aparato de telecomunicación obsoleto en procesador expresivo.' },
    ],
    moaieVector: [0.78, 0.86, 0.76, 0.8, 0.74],
    moaieText: {
      M: 'Parlante dinámico invertido, disco rotatorio, botón de colgar, cableado interno reconectado a plug 1/4" y carcasa plástica del teléfono Entel, junto a flujo vocal y señal de video analógico.',
      O: 'Teléfono Entel de disco modificado acoplado a interfaz de audio, computadora con Max/MSP, reproductor de DVD, mixer de video analógico y sistema de proyección/amplificación.',
      A: 'Tres intérpretes (recitador/ejecutante del tubo, operador de delay en Max/MSP y operador del mixer de video) junto con el filtrado físico del tubo y el patch digital.',
      I: 'Emisión vocal captada a corta distancia por el parlante del auricular; control continuo de tiempo/feedback de delay con mouse; manipulación de perillas de brillo, contraste y corte en el mixer.',
      E: 'Disposición escénica de mesa con los tres intérpretes distribuidos frente al público y proyección analógica procesada sobre la pared posterior.',
    },
    moaieRecursive: false,
    interfaceProfile: {
      affordance: 0.86,
      liveness: 0.78,
      playability: 0.78,
      learnability: 0.8,
      situatedness: 0.78,
      mediality: 0.48,
      mapping: 0.62,
      sensorimotor_scheme: 0.54,
      ergonomics: 0.38,
      expressivity: 0.74,
    },
    acousticContent:
      'El parlante del auricular actúa por inducción electromagnética inversa como micrófono dinámico pasivo: su membrana rígida y geometría interna recortan graves y agudos extremos e introducen una compresión/distorsión característica de línea telefónica, sobre la cual el delay con realimentación construye capas rítmicas y acumulaciones texturales.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
  {
    slug: 'citaralab',
    title: 'CítaraLab',
    workTitle: 'CítaraLab',
    aliases: ['Cítararm', 'Citararm', 'Citaragame', 'Supercitar'],
    synopsis:
      'Gamestrument híbrido electroacústico-visual para cuatro intérpretes que integra una cítara antigua de 15 cuerdas con acelerómetro móvil, Max/MSP 8.2 y un videojuego original en Godot 4.7 con partitura procedural y condición de victoria o derrota.',
    description:
      'CítaraLab es un "gamestrument" híbrido electroacústico-visual conformado por una cítara acústica antigua de 15 cuerdas (sin afinación estándar, captada con micrófono de contacto y equipada con un smartphone Android en brazalete enviando acelerómetro vía Sensors2OSC), procesada en Max/MSP 8.2.2 e integrada en tiempo real con un videojuego original programado en Godot 4.7.\n\nRequiere cuatro intérpretes asimétricos: Cítara-Man (ejecuta la cítara y desplaza su personaje inclinando/rotando el brazo), Cítara-Recorder (joystick 1: cambia entre escenarios A/B/C y graba loops de 10 s), Cítara-Helper (joystick 2: activa y apaga botones de efectos en el mapa) y Effects-Enhancer (controlador MIDI de 8 faders y 3 knobs que modulan pares acoplados de audio+video como Reverb+Blur o Bitcrusher+Pixelación).',
    courseId: 'i2',
    year: 2026,
    cohortGroup: 'G12',
    family: 'Gamestrument / Cordófono aumentado audiovisual',
    sachsHornbostel: '314.122 — Cítara de tabla verdadera sin diapasón + 53 (sistema electroacústico-lúdico interactivo)',
    teachers: ['Luciano Azzigotti', 'Agustín Salzano', 'Emanuel Juliá'],
    memberNames: ['Amadeo Cuevas', 'Thiago Mansilla Tarifa', 'Elian Rossomando', 'Jazmín Tarragona'],
    heroImageUrl: `${R2_SEED_BASE}/g12-citaralab/poster.jpg`,
    heroVideoUrl: `${R2_SEED_BASE}/g12-citaralab/hero-loop.mp4`,
    obraVideoUrl: `${R2_SEED_BASE}/g12-citaralab/obra.mp4`,
    coloquioVideoUrl: 'https://youtu.be/Q8HQ07mjnEY',
    gallery: [
      {
        url: `${R2_SEED_BASE}/g12-citaralab/poster.jpg`,
        type: 'image',
        caption: 'Ejecución de CítaraLab en cuarteto: cítara con sensor en brazo, dos joysticks, controlador MIDI y partitura procedural en Godot.',
      },
      {
        url: `${R2_SEED_BASE}/g12-citaralab/setup-citaralab.jpg`,
        type: 'image',
        caption: 'Disposición material completa del sistema: cítara de 15 cuerdas, celular con Sensors2OSC, placa de audio, joysticks USB y controlador MIDI.',
      },
      {
        url: `${R2_SEED_BASE}/g12-citaralab/partitura-procedural.jpg`,
        type: 'image',
        caption: 'Ejemplos de partitura procedural de instrucciones en pantalla: experimento fallido (✕) y experimento completado al 100% (✓).',
      },
    ],
    proyectoPdfUrl: `${R2_SEED_BASE}/g12-citaralab/proyecto-y-partitura.pdf`,
    partituraPdfUrl: `${R2_SEED_BASE}/g12-citaralab/proyecto-y-partitura.pdf`,
    vlogUrl: `${R2_SEED_BASE}/g12-citaralab/vlog.pdf`,
    repoUrl: `${R2_SEED_BASE}/g12-citaralab/bin-patches.zip`,
    links: [
      { label: 'Coloquio final CítaraLab (YouTube)', url: 'https://youtu.be/Q8HQ07mjnEY', kind: 'youtube' },
      { label: 'Obra final CítaraLab (Video MP4)', url: `${R2_SEED_BASE}/g12-citaralab/obra.mp4`, kind: 'other' },
      { label: 'Proyecto + Guía de interpretación y partitura (PDF)', url: `${R2_SEED_BASE}/g12-citaralab/proyecto-y-partitura.pdf`, kind: 'pdf' },
      { label: 'Vlog / Bitácora de creación (PDF)', url: `${R2_SEED_BASE}/g12-citaralab/vlog.pdf`, kind: 'pdf' },
      { label: 'Código Godot 4.7 + Patches Max V25 (_bin)', url: `${R2_SEED_BASE}/g12-citaralab/bin-patches.zip`, kind: 'repo' },
      { label: 'Pre-entrega nov: Citararm Obra (YouTube)', url: 'https://youtu.be/qAcJgELO7S8', kind: 'youtube' },
      { label: 'Pre-entrega nov: Coloquio Citararm (YouTube)', url: 'https://youtu.be/ufG9VSfEZa8', kind: 'youtube' },
    ],
    ethics: {
      disposicion_material:
        'Cítara acústica antigua de 15 cuerdas de madera sin afinación estándar (conservada sin intervención destructiva), micrófono de contacto, smartphone Android fijado con brazalete deportivo (Sensors2OSC por Wi-Fi/Bluetooth), placa de sonido estéreo, 2 joysticks USB estilo PlayStation, controlador MIDI (8 faders + 3 knobs), notebook corriendo Max/MSP 8.2.2 + Godot 4.7 interconectados vía OSC y Spout, y pantalla/proyector.',
      modo_mediacion:
        'Acuña el modo "gamestrument": la cítara es simultáneamente generador acústico (umbrales de ataque normal >3.5% y fuerte >15%, cuerda pulsada con presión sobre cuerda contigua, golpe de uña y fricciones no detectadas por el umbral) y controlador espacial por inclinación/rotación del brazo. Existe reciprocidad tensa entre reglas del videojuego (que penalizan errores haciendo fallar el experimento) y la libertad expresiva del cuarteto sobre alturas, micro-tiempos y mezcla.',
      mapa_mediacion:
        'Dialoga con el Long String Instrument de Ellen Fullman, las guitarras de Hans Reichel, la cítara audiovisual de Adriana Sá (AG#3), Modal Kombat, Pathfinder de Christos Michalakos y art games como Elektroplankton y Proteus. Orquesta cuatro roles especializados coordinados por una partitura procedural en pantalla con cronómetro regresivo (~3 min) y bancos de loop por habitación (Escenarios A, B y C).',
      teleologia:
        'Incorporar las mecánicas de los videojuegos como condición constitutiva del hacer musical en tiempo real, promoviendo el encuentro colectivo lúdico en dos instancias dramáticas (una partida fallida y una victoriosa) e interrogando políticamente hasta qué punto son propias nuestras decisiones cuando un sistema externo orienta nuestras acciones.',
    },
    tagAssignments: [
      { slug: 'acustico-modificado', dimension: 'disposicion_material', justification: 'Cítara antigua de 15 cuerdas preservada con su afinación hallada, intervenida de modo reversible con piezo y brazalete.' },
      { slug: 'piezoelectrico', dimension: 'disposicion_material', justification: 'Micrófono de contacto calibrado a dos umbrales dinámicos de ataque (3.5% y 15%).' },
      { slug: 'embebido-sensores', dimension: 'disposicion_material', justification: 'Acelerómetro de smartphone en brazalete transmitiendo postura del brazo por Sensors2OSC.' },
      { slug: 'no-teclado', dimension: 'disposicion_material', justification: 'Cuerdas no temperadas + gestualidad de brazo + gamepads + faders en lugar de teclado cromático.' },
      { slug: 'gamestrument', dimension: 'modo_mediacion', justification: 'Caso fundacional del término: las reglas de victoria/derrota del videojuego gobiernan la ejecución musical.' },
      { slug: 'tangible', dimension: 'modo_mediacion', justification: 'Pulsación de cuerdas, bending por presión lateral y percusión con uña sobre la caja de madera.' },
      { slug: 'intangible', dimension: 'modo_mediacion', justification: 'Navegación espacial del avatar Cítara-Man mediante inclinación y rotación del brazo en el aire.' },
      { slug: 'rasgado', dimension: 'modo_mediacion', justification: 'Ataques de cuerda pulsada simple/múltiple y fricciones de uña entre ataques.' },
      { slug: 'danza-de-agencia', dimension: 'modo_mediacion', justification: 'Control recíproco entre las misiones algorítmicas de Godot y las decisiones musicales de los jugadores.' },
      { slug: 'intersubjetivo', dimension: 'modo_mediacion', justification: 'Cuatro intérpretes interdependientes (CM, CR, CH, EE): un error de cualquiera hace fallar el experimento.' },
      { slug: 'partitura-procedural', dimension: 'mapa_mediacion', justification: 'Generación dinámica de consignas simbólicas en pantalla con validación en tiempo real.' },
      { slug: 'red-osc-midi', dimension: 'mapa_mediacion', justification: 'Integración simultánea Sensors2OSC + MIDI + 2 USB gamepads + Max/MSP 8.2 + Godot 4.7 vía OSC/Spout.' },
      { slug: 'ludico-colectivo', dimension: 'teleologia', justification: 'Encuentro grupal lúdico estructurado en dos partidas (derrota deliberada y victoria cooperativa).' },
      { slug: 'critica-de-agencia', dimension: 'teleologia', justification: 'Problematiza la autonomía humana cuando un protocolo externo orienta las acciones del grupo.' },
    ],
    moaieVector: [0.82, 0.9, 0.94, 0.96, 0.88],
    moaieText: {
      M: 'Cítara acústica de madera de 15 cuerdas sin afinación estándar, micrófono de contacto, sensores inerciales de smartphone, controladores físicos (2 joysticks + MIDI) y flujos digitales de audio/video (Max + Godot/Spout).',
      O: 'Sistema gamestrument distribuido: cuerpo acústico-gestual de la cítara enlazado al laboratorio virtual de tres habitaciones (Escenarios A, B y C) y banco de loops/efectos audiovisuales.',
      A: 'Cuatro intérpretes humanos con roles asimétricos (Cítara-Man, Cítara-Recorder, Cítara-Helper, Effects-Enhancer) en co-agencia con el generador procedural de misiones de Godot.',
      I: 'Ataques normales/fuertes y fricciones en cítara, inclinación/rotación de brazo en 4 ejes, navegación/grabación con gamepads y mezcla audiovisual sinestésica (Reverb+Blur, Pitch+Zoom, Delay+Trails, Bitcrusher+Pixelación, Flanger+Rotación, EQ+Desaturación).',
      E: 'Espacio compartido de juego-concierto con pantalla/proyección del laboratorio virtual visible para intérpretes y audiencia bajo cuenta regresiva de 3 minutos.',
    },
    moaieRecursive: true,
    interfaceProfile: {
      affordance: 0.78,
      liveness: 0.84,
      playability: 0.64,
      learnability: 0.54,
      situatedness: 0.82,
      mediality: 0.46,
      mapping: 0.48,
      sensorimotor_scheme: 0.3,
      ergonomics: 0.44,
      expressivity: 0.84,
    },
    acousticContent:
      'La cítara de 15 cuerdas conserva una afinación inestable no temperada producto de su desgaste histórico. El detector de envolvente en Max/MSP discrimina dos umbrales dinámicos (3,5% ataque normal, 15% ataque fuerte), permitiendo intercalar fricciones suaves sobre la tapa armónica por debajo del umbral sin disparar eventos lógicos en Godot, mientras 6 cadenas DSP se acoplan 1:1 a shaders visuales vía Spout.',
    aiAttribution:
      'Revisión de redacción, planeamiento de factibilidad, programación integral del videojuego en Godot, asistencia amplia en patches de Max/MSP y edición de imágenes mediante ChatGPT (modelos GPT-6 razonamiento Alta y GPT-6.2 Work Sol Medio, última consulta 12/12/2026).',
    featured: true,
    status: 'published',
  },
  {
    slug: 'tierra-y-agua',
    title: 'Tierra y agua',
    workTitle: 'Tierra y agua · Obra 1',
    aliases: ['Didgeridoo-Palo de lluvia', 'Dapozo 2025'],
    synopsis:
      'Hibridación aerófono–idiofónica corporalizada: didgeridoo casero en Re2 (156,5 cm) fusionado estructuralmente con dos palos de lluvia laterales de 150 cm y un sistema autónomo embebido (ESP32 + micrófono digital INMP441 + MPU-6050 + parlantes integrados).',
    description:
      'Tierra y agua (Instrumento II, 2025, Grupo 5 — Darío Daniel Dapozo) surge de la unión física y funcional de un didgeridoo central (156,5 cm, afinado en Re2 mediante la fórmula de cuarto de onda y termoformado con abolladuras internas, boquilla adaptada de termocupla de agua e injerto distal) con dos palos de lluvia laterales de 150 cm rellenos con obstáculos plásticos y semillas de maíz, conformando un bloque tripartito indivisible.\n\nA esta hibridación acústica se suma un sistema electrónico embebido y autónomo sin computadora externa: un microcontrolador ESP32 lee un micrófono digital MEMS INMP441 (I2S 44.1 kHz / 32-bit) y un sensor inercial MPU-6050 (acelerómetro + giróscopo) para amplificar y transformar el flujo combinado mediante un amplificador MAX98357A y dos parlantes de 29 mm montados en el propio tubo. Sin apoyarse en el piso, exige desplazamientos amplios (>3 m), inclinaciones de 0° a 180°, giros axiales y una notación corporal original de 6 pistas.',
    courseId: 'i2',
    year: 2025,
    cohortGroup: 'G05',
    family: 'Híbrido aerófono–idiófono granular con electrónica embebida autónoma',
    sachsHornbostel: '423.121.11 (trompeta tubular recta / didgeridoo) + 112.13 (idiófono de sacudimiento tubular / palo de lluvia) + 53 (ESP32 I2S embebido)',
    teachers: ['Luciano Azzigotti', 'Agustín Salzano', 'Emanuel Juliá'],
    memberNames: ['Darío Daniel Dapozo'],
    heroImageUrl: `${R2_ROOT}/2025/dapozo-tierra-y-agua/poster.jpg`,
    heroVideoUrl: `${R2_ROOT}/2025/dapozo-tierra-y-agua/hero-loop.mp4`,
    obraVideoUrl: 'https://www.youtube.com/watch?v=MOXhRQowslQ',
    coloquioVideoUrl: 'https://youtu.be/yFROjE982Ig',
    gallery: [
      {
        url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/poster.jpg`,
        type: 'image',
        caption: 'Ejecución de Tierra y agua: control simultáneo de soplido (drone Re2) e inclinación angular del bloque tripartito.',
      },
      {
        url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/circuito-esp32.jpg`,
        type: 'image',
        caption: 'Módulo electrónico embebido sobre el cuerpo tubular: DOIT ESP32 DEV KIT V1, MPU-6050, INMP441 y MAX98357A.',
      },
      {
        url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/partitura-tierra-y-agua.jpg`,
        type: 'image',
        caption: 'Partitura corporal-sonora de 6 pistas (emisión, fonación, inclinación 0°–180°, giro lateral, giro axial y electrónica).',
      },
    ],
    proyectoPdfUrl: `${R2_ROOT}/2025/dapozo-tierra-y-agua/informe.pdf`,
    partituraPdfUrl: `${R2_ROOT}/2025/dapozo-tierra-y-agua/partitura.pdf`,
    vlogUrl: 'https://www.youtube.com/watch?v=fvaoCLL2P_Q',
    repoUrl: `${R2_ROOT}/2025/dapozo-tierra-y-agua/codigo-esp32.txt`,
    links: [
      { label: 'Obra: Tierra y agua (YouTube)', url: 'https://www.youtube.com/watch?v=MOXhRQowslQ', kind: 'youtube' },
      { label: 'Coloquio final (YouTube)', url: 'https://youtu.be/yFROjE982Ig', kind: 'youtube' },
      { label: 'Bitácora de construcción (YouTube)', url: 'https://www.youtube.com/watch?v=fvaoCLL2P_Q', kind: 'youtube' },
      { label: 'Informe organológico (PDF)', url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/informe.pdf`, kind: 'pdf' },
      { label: 'Partitura y tabla de símbolos (PDF)', url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/partitura.pdf`, kind: 'pdf' },
      { label: 'Código ESP32 I2S (codigo 1.1.txt)', url: `${R2_ROOT}/2025/dapozo-tierra-y-agua/codigo-esp32.txt`, kind: 'patch' },
    ],
    ethics: {
      disposicion_material:
        'Bloque tripartito indivisible de plástico negro rígido (3 mm, estrías internas): tubo central de didgeridoo de 156,5 cm (Ø 32 mm, afinado en Re2, con abolladuras inducidas por calor, boquilla de termocupla de agua e injerto distal) adherido de fábrica a dos palos de lluvia laterales de 150 cm con obstáculos cilíndricos plásticos y semillas de maíz. Sistema embebido autónomo integrado al cuerpo: ESP32 DEV KIT V1, micrófono digital MEMS INMP441, sensor inercial MPU-6050, amplificador I2S MAX98357A y dos parlantes de 29 mm.',
      modo_mediacion:
        'Mediación acústica cruzada y corporalizada: el soplido/drone del didgeridoo se entrelaza en tiempo real con la caída granular de las semillas activada por inclinación (0°–180°), giro axial (±30°) y oscilaciones auxiliares que a su vez modulan la columna de aire. La electrónica embebida no sustituye el sonido físico sino que amplifica y fusiona ambos módulos en un único canal sensible a la postura.',
      mapa_mediacion:
        'Converge genealogías tradicionales (didgeridoo australiano + palo de lluvia) con luthería electrónica embebida (ESP32/I2S sin PC externa) y un sistema notacional híbrido propio inspirado en Stone (1980), Read (1979), Koumoulas (2019), Labanotation y Eshkol-Wachman.',
      teleologia:
        'Romper el estatismo postural y ritual tradicional del didgeridoo y convertir al palo de lluvia en un módulo de control gestual continuo y exigente: acercar la ejecución musical al pensamiento del cuerpo en movimiento y la conquista espacial (>3 m de territorio escénico).',
    },
    tagAssignments: [
      { slug: 'acustico-modificado', dimension: 'disposicion_material', justification: 'Didgeridoo termoformado con abolladuras e injertos fusionado a dos palos de lluvia con semillas de maíz.' },
      { slug: 'embebido-sensores', dimension: 'disposicion_material', justification: 'ESP32 autónomo + acelerómetro/giróscopo MPU-6050 + micrófono digital INMP441 + MAX98357A y parlantes de 29 mm en el tubo.' },
      { slug: 'no-teclado', dimension: 'disposicion_material', justification: 'Control puramente postural, respiratorio y gravitacional en un cuerpo tubular de 1,56 m.' },
      { slug: 'tangible', dimension: 'modo_mediacion', justification: 'Peso completo sostenido por el cuerpo del intérprete, embocadura directa y resistencia inercial de la carga granular.' },
      { slug: 'danza-de-agencia', dimension: 'modo_mediacion', justification: 'Negociación continua entre respiración, esfuerzo físico, gravedad de las semillas y respuesta del tubo.' },
      { slug: 'modulante-opaco', dimension: 'modo_mediacion', justification: 'Un único canal microfónico interno y procesamiento embebido fusionan aerófono e idiófono en un tercer sonido híbrido.' },
      { slug: 'escucha-situada', dimension: 'teleologia', justification: 'Demanda desplazamiento corporal continuo y >3 m de territorio escénico para habitar el espacio desde el gesto.' },
    ],
    moaieVector: [0.84, 0.88, 0.72, 0.86, 0.78],
    moaieText: {
      M: 'Tubo tripartito de plástico negro rígido termoformado (156,5 cm / 150 cm), boquilla de termocupla, semillas de maíz, obstáculos plásticos y electrónica embebida (ESP32, INMP441, MPU-6050, MAX98357A, dos parlantes de 29 mm).',
      O: 'Ente híbrido aerófono–idiófono granular en bloque indivisible con cadena de procesamiento y amplificación I2S autónoma integrada en el propio cuerpo.',
      A: 'Intérprete solista en alta exigencia cinética y postural (respiración, torsión, inclinación, equilibrio) en diálogo con la inercia gravitacional del material granular.',
      I: 'Interacción acústica cruzada entre emisión de drone/fonación (/m/, /b/), ángulos de inclinación (0°–180°), giro axial (±30°), oscilaciones auxiliares y sensado inercial MPU-6050.',
      E: 'Instrumento portátil y auto-amplificado que exige más de 3 metros de territorio libre para el desplazamiento corporal en escena.',
    },
    moaieRecursive: true,
    interfaceProfile: {
      affordance: 0.78,
      liveness: 0.94,
      playability: 0.58,
      learnability: 0.52,
      situatedness: 0.88,
      mediality: 0.78,
      mapping: 0.76,
      sensorimotor_scheme: 0.52,
      ergonomics: 0.88,
      expressivity: 0.88,
    },
    acousticContent:
      'La columna de aire del tubo central (156,5 cm, Ø 32 mm, corrección de extremo abierto Δ ≈ 0,976 cm) resuena como tubo de cuarto de onda en Re2 con alteraciones modales por abolladuras térmicas. Las oscilaciones auxiliares requeridas para controlar la caída de las semillas de maíz en los tubos laterales perturban simultáneamente el drone aerófono, mientras el micrófono MEMS INMP441 capta la mezcla interna en I2S (44.1 kHz / 32-bit) hacia dos parlantes de 29 mm integrados.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
  {
    slug: 'noclip',
    title: '/noclip',
    workTitle: '/noclip',
    aliases: ['noclip', 'NOCLIP'],
    synopsis:
      'Obra-instrumento multimodal en Mozilla Hubs ambientada en una réplica digital a escala de la casa del compositor durante el aislamiento: fantasmas sonoros coreografían rutinas domésticas y cada espectador compone su mezcla al recorrer o habitar el espacio.',
    description:
      '/noclip es una obra multimodal basada en la plataforma Mozilla Hubs, creada por Lautaro Lovotti en 2020 en la cátedra Instrumento 2 (UNTREF). Se desarrolla dentro de una réplica digital a escala de la casa del compositor, espacio que tomó protagonismo como escenario de su rutina y vida diaria durante los períodos de aislamiento.\n\nDentro de esta casa, fantasmas sonoros reinterpretan sus rutinas y se mueven en una coreografía coordinada. Recorren el espacio transfigurado y proponen diversos paisajes sonoros dependiendo de la posición de les espectadores. Para su recorrido, se recomienda elegir de antemano un plan: quedarse estático en un ambiente y escuchar la obra desenvolverse alrededor, tratar de seguir a alguno de estos fantasmas en su recorrido, o simplemente vagar de forma improvisativa, escuchando las configuraciones sonoras emergentes.',
    courseId: 'i2',
    year: 2020,
    cohortGroup: 'UNTREF 2020',
    family: 'Instrumento arquitectónico virtual / Entorno inmersivo WebXR',
    sachsHornbostel: '53 — Sistema electroacústico virtual espacializado en entorno 3D navegable (WebXR / Mozilla Hubs)',
    teachers: ['Luciano Azzigotti'],
    memberNames: ['Lautaro Lovotti'],
    heroImageUrl: `${R2_ROOT}/2020/lovotti-noclip/poster.jpg`,
    heroVideoUrl: '',
    obraVideoUrl: 'https://youtu.be/mvy89-0JoNE',
    coloquioVideoUrl: '',
    gallery: [
      {
        url: `${R2_ROOT}/2020/lovotti-noclip/poster.jpg`,
        type: 'image',
        caption: 'Interior de la réplica digital a escala de la casa del compositor en Mozilla Hubs (/noclip, 2020).',
      },
    ],
    proyectoPdfUrl: '',
    partituraPdfUrl: '',
    vlogUrl: '',
    repoUrl: '',
    links: [
      { label: 'Registro audiovisual de /noclip (YouTube)', url: 'https://youtu.be/mvy89-0JoNE', kind: 'youtube' },
    ],
    ethics: {
      disposicion_material:
        'Arquitectura digital 3D a escala real modelada a partir de la vivienda del compositor y desplegada sobre Mozilla Hubs (WebXR + motor de audio espacial WebAudio). No depende de un resonador acústico físico dedicado, sino de mallas geométricas, fuentes sonoras móviles espacializadas ("fantasmas sonoros") y el dispositivo de escucha/navegación de cada visitante.',
      modo_mediacion:
        'Mediación intangible y recíproca: los fantasmas sonoros ejecutan una coreografía temporal autónoma, pero el espectador actúa como intérprete espacial al decidir su punto de escucha o desplazamiento (estático, persecución o deriva improvisativa). La distancia y orientación en el espacio 3D modulan continuamente la mezcla binaural.',
      mapa_mediacion:
        'Conecta la tradición de la instalación sonora espacializada y el paisaje sonoro doméstico con las plataformas sociales WebXR (Mozilla Hubs) y la mecánica de navegación libre en videojuegos ("noclip"). Surge en el umbral histórico del aislamiento de 2020, trasladando la escena de concierto al interior doméstico virtualizado.',
      teleologia:
        'Transformar la rutina del encierro en una topografía de escucha situada y polifónica: disolver la frontalidad entre escenario y audiencia para que cada recorrido genere una versión irrepetible de la obra.',
    },
    tagAssignments: [
      { slug: 'sintesis-algoritmica', dimension: 'disposicion_material', justification: 'Motor WebXR y audio espacial binaural de Mozilla Hubs como soporte constructivo principal.' },
      { slug: 'no-teclado', dimension: 'disposicion_material', justification: 'La interfaz es la propia planta arquitectónica 3D navegable en primera persona.' },
      { slug: 'intangible', dimension: 'modo_mediacion', justification: 'Interacción puramente espacial y virtual sin resistencia mecánica acústica directa.' },
      { slug: 'agentes-autonomos', dimension: 'modo_mediacion', justification: 'Fantasmas sonoros que recorren la casa siguiendo una coreografía coordinada propia.' },
      { slug: 'danza-de-agencia', dimension: 'modo_mediacion', justification: 'La mezcla emerge de la negociación entre el trayecto de los fantasmas y el plan de recorrido del oyente.' },
      { slug: 'espacio-virtual', dimension: 'mapa_mediacion', justification: 'Réplica digital a escala de la casa del compositor habitada en tiempo real en Mozilla Hubs.' },
      { slug: 'escucha-situada', dimension: 'teleologia', justification: 'Propone tres planes de escucha situada (estático, seguimiento o deriva improvisativa).' },
    ],
    moaieVector: [0.42, 0.86, 0.9, 0.85, 0.98],
    moaieText: {
      M: 'Mallas 3D arquitectónicas, fuentes de audio espacializado (WebAudio binaural), señales digitales de rutinas domésticas y navegador WebXR.',
      O: 'Réplica digital a escala de la vivienda del compositor en Mozilla Hubs operando como instrumento-arquitectura multimodal.',
      A: 'Fantasmas sonoros autónomos con coreografía coordinada en co-agencia con les espectadores-navegantes que recorren la escena.',
      I: 'Desplazamiento en primera persona (permanencia estática, seguimiento de un fantasma o deriva libre) que reconfigura distancias, atenuaciones y superposiciones sonoras en tiempo real.',
      E: 'Entorno virtual 3D en red (Mozilla Hubs) surgido del aislamiento doméstico de 2020; la espacialidad virtual constituye la dimensión primaria del instrumento (E = 0.98).',
    },
    moaieRecursive: true,
    interfaceProfile: {
      affordance: 0.8,
      liveness: 0.46,
      playability: 0.86,
      learnability: 0.88,
      situatedness: 0.96,
      mediality: 0.18,
      mapping: 0.55,
      sensorimotor_scheme: 0.62,
      ergonomics: 0.32,
      expressivity: 0.66,
    },
    acousticContent:
      'La espacialización binaural en Mozilla Hubs modela atenuación por distancia y direccionalidad en tiempo real entre las trayectorias móviles de los fantasmas sonoros y el avatar del oyente, generando una acústica virtual emergente sin reverberador físico fijo.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
  {
    slug: 'calinco',
    title: 'Calinco',
    workTitle: 'Calinco · Obra 1',
    aliases: ['Obra 1', 'Calinco [2015]'],
    synopsis:
      'Instrumento algorítmico-vocal en Pure Data + GEM para tres cantantes ("calinquistas") y bandada de Boids: la voz entonada como sinusoide pura, un micrófono DIY con potenciómetro y un micrófono de contacto negocian atracción, caos y libertad con cuatro agentes autónomos.',
    description:
      'Calinco [2015] es un instrumento electroacústico-algorítmico y pieza musical ("Obra 1") de Emanuel Juliá para tres cantantes y electrónica en tiempo real, estrenado en Instrumento 2 [Voz y Tecnologías] (Licenciatura en Música, UNTREF, cátedra Azzigotti | Crespo) e interpretado por Luciano Pelizza, Sebastián Navarro y Emanuel Juliá.\n\nSu núcleo en Pure Data (`calinco.pd`, con el subpatch `pd escuchar` basado en `fiddle~` y `env~` más visualización en GEM) articula una bandada de cuatro Boids bajo la consigna *"del Caos a la Libertad, de la Individualidad al Control"*. Cada cantante ("calinquista") entona una vocal "A" sin vibrato —pareciéndose a una sinusoide para fundirse como *"un Boid más"*— mientras regula la intensidad con el potenciómetro del micrófono construido en clase y activa/desactiva Boids con la otra mano siguiendo una partitura cronométrica de ejecución en tres niveles.',
    courseId: 'i2',
    year: 2015,
    cohortGroup: 'I2 2015',
    family: 'Instrumento algorítmico-vocal / Enjambre Boids en Pure Data + GEM',
    sachsHornbostel: '53 — Instrumento electroacústico híbrido voz-software con transductores DIY y síntesis por agentes autónomos',
    teachers: ['Luciano Azzigotti', 'Agustina Crespo'],
    memberNames: ['Emanuel Juliá', 'Luciano Pelizza', 'Sebastián Navarro'],
    heroImageUrl: `${R2_ROOT}/2015/julia-calinco/poster.jpg`,
    heroVideoUrl: `${R2_ROOT}/2015/julia-calinco/hero-loop.mp4`,
    obraVideoUrl: 'https://youtu.be/wT0P8gFgsNQ',
    coloquioVideoUrl: '',
    gallery: [
      {
        url: `${R2_ROOT}/2015/julia-calinco/poster.jpg`,
        type: 'image',
        caption: 'Estreno en vivo de Calinco (2015): Luciano Pelizza, Sebastián Navarro y Emanuel Juliá con micrófonos DIY y netbooks.',
      },
      {
        url: `${R2_ROOT}/2015/julia-calinco/patch-calinco.jpg`,
        type: 'image',
        caption: 'Interfaz proyectada del patch calinco.pd en Pure Data ("Un caos producido por libertades individuales, pero controlado").',
      },
      {
        url: `${R2_ROOT}/2015/julia-calinco/partitura-calinco.jpg`,
        type: 'image',
        caption: 'Partitura de ejecución cronométrica en 3 niveles: activación de Boids (0–5), barras de intensidad y contorno tonal continuo.',
      },
    ],
    proyectoPdfUrl: `${R2_ROOT}/2015/julia-calinco/partitura-y-anotaciones.pdf`,
    partituraPdfUrl: `${R2_ROOT}/2015/julia-calinco/partitura-y-anotaciones.pdf`,
    vlogUrl: '',
    repoUrl: `${R2_ROOT}/2015/julia-calinco/calinco.pd`,
    links: [
      { label: 'Obra: Calinco [2015] en YouTube', url: 'https://youtu.be/wT0P8gFgsNQ', kind: 'youtube' },
      { label: 'Hoja de anotaciones y partitura (PDF)', url: `${R2_ROOT}/2015/julia-calinco/partitura-y-anotaciones.pdf`, kind: 'pdf' },
      { label: 'Patch Pure Data (calinco.pd)', url: `${R2_ROOT}/2015/julia-calinco/calinco.pd`, kind: 'patch' },
    ],
    ethics: {
      disposicion_material:
        'Tres puestos acoplados compuestos por voz humana, micrófono electret con potenciómetro de ganancia construido en clase, micrófono de contacto para disparar activación de Boids, interfaz USB de 3 entradas, computadora corriendo Pure Data (`calinco.pd` con `fiddle~`, `env~` y GEM), sistema estéreo y proyector.',
      modo_mediacion:
        'Danza de agencia explícita entre el "calinquista" y los 4 Boids: la partitura es de ejecución y no de representación debido al alto grado de aleatoriedad del enjambre. Se pide cantar sin expresión ni vibrato (sílaba "A" sinusoidal) y variar la intensidad desde el potenciómetro para que la voz no domine a los Boids, generando una virtualidad donde resulta indistinguible si suena voz o sinusoide.',
      mapa_mediacion:
        'Articula pedagogía de luthería electrónica DIY (micrófonos con consola/potenciómetro construidos en Instrumento 2), síntesis de vida artificial (algoritmo de Boids de Craig Reynolds en Pure Data + GEM) y notación de acción cronométrica en bloques de 30 segundos.',
      teleologia:
        'Explorar el equilibrio entre caos, libertad individual y control colectivo: evitar el dominio soberano del solista sobre el sistema electrónico para que la voz humana se integre horizontalmente como un Boid más dentro del enjambre sonoro.',
    },
    tagAssignments: [
      { slug: 'sintesis-algoritmica', dimension: 'disposicion_material', justification: 'Patch en Pure Data + GEM con subpatch pd escuchar (fiddle~/env~) y 4 agentes Boids.' },
      { slug: 'piezoelectrico', dimension: 'disposicion_material', justification: 'Micrófono de contacto accionado con una mano para disparar la entrada y salida de Boids.' },
      { slug: 'no-teclado', dimension: 'disposicion_material', justification: 'Control vocal continuo + potenciómetro de ganancia DIY + micrófono de contacto y disparadores discretos.' },
      { slug: 'voz-extendida', dimension: 'modo_mediacion', justification: 'Canto sinusoidal neutro ("A") sin vibrato para operar como señal de control y fundirse con el timbre electrónico.' },
      { slug: 'agentes-autonomos', dimension: 'modo_mediacion', justification: 'Cuatro Boids con comportamiento emergente y alto grado de aleatoriedad.' },
      { slug: 'danza-de-agencia', dimension: 'modo_mediacion', justification: 'Control como fuerza de atracción que no priva a los Boids de su libertad ni los independiza.' },
      { slug: 'invisible-ambiguo', dimension: 'modo_mediacion', justification: 'Busca deliberadamente la virtualidad de la fuente: que no se distinga si suena voz humana o sinusoide.' },
      { slug: 'intersubjetivo', dimension: 'modo_mediacion', justification: 'Interpretación conjunta de tres cantantes coordinados con cronómetro y proyección GEM.' },
      { slug: 'critica-de-agencia', dimension: 'teleologia', justification: 'Renuncia explícita a la dominancia del intérprete humano: la voz se vuelve "un Boid más".' },
    ],
    moaieVector: [0.58, 0.72, 0.88, 0.84, 0.7],
    moaieText: {
      M: 'Voz humana sinusoidal ("A"), cápsulas electret y micrófonos de contacto DIY con potenciómetro, interfaz USB y señales digitales en Pure Data + GEM.',
      O: 'Sistema híbrido de 3 puestos vocales-electrónicos acoplados al instrumento de software Calinco (4 Boids + motor gráfico GEM).',
      A: 'Tres cantantes ("calinquistas") en co-agencia simétrica con 4 Boids autónomos de comportamiento emergente.',
      I: 'Seguimiento continuo de altura (`fiddle~`) e intensidad regulada manualmente por potenciómetro, conmutación de Boids vía micrófono de contacto/teclas y lectura de partitura cronométrica de ejecución en 3 niveles.',
      E: 'Escena frontal de mesa en sala oscurecida (UNTREF) con amplificación estéreo y proyección visual de los Boids en tiempo real.',
    },
    moaieRecursive: true,
    interfaceProfile: {
      affordance: 0.64,
      liveness: 0.62,
      playability: 0.62,
      learnability: 0.56,
      situatedness: 0.74,
      mediality: 0.42,
      mapping: 0.42,
      sensorimotor_scheme: 0.38,
      ergonomics: 0.35,
      expressivity: 0.76,
    },
    acousticContent:
      'El subpatch `pd escuchar` analiza la voz mediante `fiddle~` (altura MIDI y ataques) y `env~` (envolvente en dB), mapeando esos descriptores al campo de atracción de cuatro Boids que sintetizan frecuencias acopladas. Al reducir el timbre vocal a una "A" casi sinusoidal controlada por potenciómetro, se borra la frontera perceptiva entre fuente acústica y síntesis.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
  {
    slug: 'con-los-ojos-bien-cerrados',
    title: 'Con los ojos bien cerrados',
    workTitle: 'Con los ojos bien cerrados',
    aliases: ['CONLOSOJOS', 'Navarro 2015'],
    synopsis:
      'Obra-instrumento para cuarteto vocal y cuatro estaciones de procesamiento electrónico en tiempo real (UNTREF, 2015): articula voz hablada narrativa, acentuación silábica, canon entonado y un clímax de partitura gráfica en cuatro colores.',
    description:
      'Con los ojos bien cerrados [2015] es una obra-instrumento de Sebastián Navarro para cuatro cantantes y procesamiento electrónico en tiempo real (~4′ 30″), realizada en Instrumento 2 [Voz y Tecnologías] (Licenciatura en Música, UNTREF, cátedra Azzigotti | Crespo).\n\nCada uno de los cuatro intérpretes opera su propia estación (micrófono vocal de mano + computadora en mesa, sumadas a 8 canales de línea y proyección). La pieza recorre una transición estructural desde el texto hablado narrativo y la segmentación silábica (*"con los ojos bien cerrados transitamos el camino, somos artistas de paso en un mundo efímero"*), pasando por un canon modal entonado con reconfiguración simultánea de los cuatro ensambles electrónicos en el compás 50, hasta disolverse en una partitura gráfica de trayectorias continuas para las cuatro voces.',
    courseId: 'i2',
    year: 2015,
    cohortGroup: 'I2 2015',
    family: 'Cuarteto vocal aumentado / Ensamble distribuido de procesamiento en vivo',
    sachsHornbostel: '53 — Ensamble electroacústico vocal de cuatro estaciones acopladas en tiempo real',
    teachers: ['Luciano Azzigotti', 'Agustina Crespo'],
    memberNames: ['Sebastián Navarro'],
    heroImageUrl: `${R2_ROOT}/2015/navarro-con-los-ojos/poster.jpg`,
    heroVideoUrl: `${R2_ROOT}/2015/navarro-con-los-ojos/hero-loop.mp4`,
    obraVideoUrl: 'https://youtu.be/CY0YGelW8-I',
    coloquioVideoUrl: '',
    gallery: [
      {
        url: `${R2_ROOT}/2015/navarro-con-los-ojos/poster.jpg`,
        type: 'image',
        caption: 'Interpretación en vivo de Con los ojos bien cerrados (2015): cuarteto vocal con micrófonos y cuatro computadoras en mesa.',
      },
      {
        url: `${R2_ROOT}/2015/navarro-con-los-ojos/seteos-navarro.jpg`,
        type: 'image',
        caption: 'Hoja de seteos iniciales del ensamble electrónico para Voces 1–3 y Voz 4, junto a las referencias de emisión vocal.',
      },
      {
        url: `${R2_ROOT}/2015/navarro-con-los-ojos/partitura-grafica-navarro.jpg`,
        type: 'image',
        caption: 'Página final de la partitura (cc. 75–89): transición hacia gestos gráficos continuos de las cuatro voces.',
      },
    ],
    proyectoPdfUrl: `${R2_ROOT}/2015/navarro-con-los-ojos/partitura.pdf`,
    partituraPdfUrl: `${R2_ROOT}/2015/navarro-con-los-ojos/partitura.pdf`,
    vlogUrl: '',
    repoUrl: '',
    links: [
      { label: 'Obra: Con los ojos bien cerrados (YouTube)', url: 'https://youtu.be/CY0YGelW8-I', kind: 'youtube' },
      { label: 'Partitura completa + seteos (PDF)', url: `${R2_ROOT}/2015/navarro-con-los-ojos/partitura.pdf`, kind: 'pdf' },
    ],
    ethics: {
      disposicion_material:
        'Cuatro puestos simétricos en mesa integrados por cuatro cantantes con micrófonos de mano DIY, cuatro computadoras con entorno de procesamiento modular/espacializado (8 canales de entrada de línea, cables mini-plug/RCA y adaptadores plug), sistema estéreo y proyector.',
      modo_mediacion:
        'Mediación vocal-electrónica distribuida e intersubjetiva: cada intérprete conjuga tres modos vocales diferenciados por color en la partitura (canto entonado en negro, voz hablada narrativa en azul, ataque silábico percusivo en rojo) con disparos y cambios de configuración en su estación digital.',
      mapa_mediacion:
        'Hibrida la escritura polifónica coral tradicional (canon a cuatro voces en compás de 4/4 a negra = 80), la declamación electroacústica y la notación gráfica contemporánea (curvas continuas cc. 75–89), coordinando los cuatro procesadores como un único meta-instrumento de cámara.',
      teleologia:
        'Construir una poética colectiva sobre el tránsito y lo efímero donde el cuarteto vocal y sus extensiones electrónicas se comportan como un cuerpo coral aumentado que transita desde la palabra inteligida hacia la pura textura gestual.',
    },
    tagAssignments: [
      { slug: 'sintesis-algoritmica', dimension: 'disposicion_material', justification: 'Cuatro estaciones de software con presets de procesamiento modular reconfigurados en vivo.' },
      { slug: 'voz-extendida', dimension: 'modo_mediacion', justification: 'Alternancia estructurada de voz hablada narrativa, ataque silábico, canto entonado y contornos gráficos.' },
      { slug: 'tangible', dimension: 'modo_mediacion', justification: 'Manipulación directa de micrófonos de mano y conmutación táctil de módulos en cada puesto.' },
      { slug: 'modulante-opaco', dimension: 'modo_mediacion', justification: 'El procesamiento electrónico transforma y superpone las voces habladas y cantadas en texturas densas.' },
      { slug: 'intersubjetivo', dimension: 'modo_mediacion', justification: 'Cuatro cantantes-operadores sincronizados en canon, unísono rítmico y reconfiguración compartida (c. 50).' },
      { slug: 'hibridacion-escenica', dimension: 'mapa_mediacion', justification: 'Convergencia de cuatro cadenas vocales-electrónicas independientes en la mezcla espacial y la escena compartida.' },
      { slug: 'escucha-situada', dimension: 'teleologia', justification: 'Experiencia coral inmersiva que conduce la escucha desde el sentido verbal hacia la textura sonora pura.' },
    ],
    moaieVector: [0.55, 0.68, 0.78, 0.76, 0.72],
    moaieText: {
      M: 'Cuatro voces humanas, micrófonos de mano DIY, 8 líneas de audio y procesamiento digital en cuatro computadoras portátiles.',
      O: 'Meta-instrumento coral distribuido de cuatro estaciones vocales-electrónicas sincronizadas mediante partitura híbrida.',
      A: 'Cuatro cantantes-operadores humanos actuando en polifonía canónica, declamación coral y gesto improvisado guiado.',
      I: 'Emisión vocal trimodal (hablada narrativa, acentuada silábica, cantada) acoplada a cambios de preset en tiempo real (seteos iniciales y unificación en c. 50) y lectura gráfica final.',
      E: 'Disposición frontal de mesa en sala de concierto experimental (UNTREF) con amplificación estéreo de 8 canales y proyección.',
    },
    moaieRecursive: false,
    interfaceProfile: {
      affordance: 0.72,
      liveness: 0.76,
      playability: 0.74,
      learnability: 0.72,
      situatedness: 0.76,
      mediality: 0.44,
      mapping: 0.58,
      sensorimotor_scheme: 0.58,
      ergonomics: 0.36,
      expressivity: 0.82,
    },
    acousticContent:
      'Las cuatro voces se captan a corta distancia con micrófonos de mano y se procesan independientemente en cuatro estaciones que alimentan 8 canales de línea, permitiendo pasar de la inteligibilidad hablada en canon a nubes espectrales y contornos glissando continuos.',
    aiAttribution: '',
    featured: true,
    status: 'published',
  },
];
