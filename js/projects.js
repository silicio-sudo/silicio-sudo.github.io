/* ============================================================
   Datos curados de los proyectos (se combinan con la API de GitHub)
   ------------------------------------------------------------
   Añade aquí descripciones, funcionalidades y colores a medida.
   Cualquier repositorio de GitHub que NO esté aquí aparecerá
   igualmente de forma automática con sus datos públicos.

   Claves: nombre del repo en minúsculas.
   ============================================================ */

const GITHUB_USER = "silicio-sudo";

const CURATED = {
  "rutalibre": {
    order: 1,
    emoji: "🚴",
    color: "#22d3ee",
    tagline: "Registra, compite y mejora",
    description: "Registra tus salidas en bicicleta, corriendo o andando y compite contra tus propios segmentos. Gratis y sin cuentas.",
    features: [
      "Registro GPS en vivo de tus salidas",
      "Segmentos propios para competir contra ti",
      "Sensores BLE (pulsómetro, cadencia…)",
      "Entrenador por voz en español",
      "Exportación a GPX e historial completo"
    ],
    tech: ["Android", "Java", "GPS", "Bluetooth LE"]
  },
  "rutagrava": {
    order: 2,
    emoji: "🧭",
    color: "#a3e635",
    tagline: "Rutas gravel, sin sorpresas",
    description: "Calcula rutas en bicicleta y descubre el tipo de firme, el tráfico y el porcentaje de asfalto frente a pista.",
    features: [
      "Tipo de ruta: asfalto, pista, sendero",
      "Estimación de tráfico en cada tramo",
      "Porcentaje asfalto vs. pista",
      "Totalmente gratuita"
    ],
    tech: ["Android", "Mapas", "GPS"]
  },
  "rutaclima": {
    order: 3,
    emoji: "🌬️",
    color: "#60a5fa",
    tagline: "El tiempo de tu ruta, kilómetro a kilómetro",
    description: "Sube tu GPX y obtén previsión de viento, lluvia y temperatura a lo largo de toda tu ruta, con el tiempo ganado o perdido por el viento.",
    features: [
      "Importa rutas GPX/TCX",
      "Viento cefálico, de cola o cruzado",
      "Lluvia, temperatura y sensación térmica",
      "Mapa con la ruta coloreada",
      "Tiempo ganado/perdido vs. sin viento"
    ],
    tech: ["Android", "HTML/CSS/JS", "Open-Meteo", "Leaflet"]
  },
  "futboltotal": {
    order: 4,
    emoji: "⚽",
    color: "#fbbf24",
    tagline: "Todo el fútbol, en tu mano",
    description: "Calendario, resultados y encuentros de fútbol nacional e internacional, gratis y solo para Android.",
    features: [
      "Calendario de competiciones",
      "Resultados en tiempo real",
      "Ligas nacionales e internacionales"
    ],
    tech: ["Android"]
  },
  "baskettotal": {
    order: 5,
    emoji: "🏀",
    color: "#fb7185",
    tagline: "El baloncesto, al completo",
    description: "Aplicación dedicada al mundo del baloncesto para Android: ligas, NBA, FIBA y competiciones europeas.",
    features: [
      "NBA y FIBA",
      "Ligas y competiciones europeas",
      "Resultados y calendario"
    ],
    tech: ["Android"]
  },
  "ciclismototal": {
    order: 6,
    emoji: "🚵",
    color: "#a855f7",
    tagline: "El calendario del ciclismo",
    description: "Calendario y pruebas de ciclismo para Android: carretera, gravel, MTB, ciclocross y pruebas UCI.",
    features: [
      "Calendario de pruebas",
      "Carretera, gravel, MTB y ciclocross",
      "Pruebas UCI"
    ],
    tech: ["Android"]
  },
  "soplao-cantabru": {
    order: 7,
    emoji: "⛰️",
    color: "#f97316",
    tagline: "Los 10.000 del Soplao, en tu móvil",
    description: "App Android no oficial para seguir Los 10.000 del Soplao: tracks oficiales, rutómetro, cortes, meteorología, avisos por voz y mapa offline.",
    features: [
      "Tracks oficiales de todas las distancias",
      "Rutómetro vivo: controles, cortes y avituallamientos",
      "Avisos por voz de ritmo, cortes y desvíos",
      "Mapa offline por prueba y meteo Open-Meteo",
      "Grabación GPS, exportación GPX y Strava"
    ],
    tech: ["Android", "GPS", "Mapa offline", "Open-Meteo", "Voz"]
  },
  "pentest-agents": {
    order: 8,
    emoji: "🛡️",
    color: "#e879f9",
    tagline: "Pentesting autorizado por fases",
    description: "Herramientas Windows + Android para evaluaciones de seguridad autorizadas, no intrusivas y no destructivas. Informes PDF/Markdown/JSON y agentes por fases.",
    explanationTitle: "Explicación de PentestAgent.apk",
    explanation: "Aplicación Android nativa sin root ni dependencias. Orquesta agentes por fases: alcance y autorización, reconocimiento, enumeración, análisis, validación, evidencia e informe. Exige permiso previo, explícito y vigente, objetivo incluido, puertos permitidos, exclusiones respetadas, nonIntrusiveOnly, nonDestructiveOnly e iHavePermission. Comprueba conexiones TCP sin payload y, en URLs HTTP(S) in-scope, envía HEAD sin cuerpo, credenciales, query, redirecciones ni payloads. Revisa CSP, frame-ancestors, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS, Content-Type, Server, X-Powered-By, Location y Set-Cookie. No hace exploits, payloads, fuerza bruta, credential attacks, phishing, malware, persistencia, evasión, DoS, exfiltración, lectura de secretos, modificación ni movimiento lateral. Genera report.pdf + report.md + report.json + phases + evidencia saneada + remediación + retest + límites. Pulsa Guardar PDF donde quieras: selector Android ACTION_CREATE_DOCUMENT + ContentResolver; no pide WRITE_EXTERNAL_STORAGE. Requiere solo permiso INTERNET. Descarga e instala la APK permitiendo instalar apps desde la aplicación que la abra; si Android avisa, revisa origen. APK debug-signed, no Play Store. No certifica seguridad; requiere revisión humana, remediación y retest autorizado.",
    features: [
      "PentestAgent APK Android nativa",
      "Windows BAT + versión portable",
      "Scope y autorización obligatoria",
      "PDF + Markdown + JSON",
      "Guardar PDF donde quieras"
    ],
    tech: ["Android", "Windows", "PDF", "Agentes"],
    downloadUrl: "PentestAgent.apk",
    downloadName: "PentestAgent.apk",
    downloadLabel: "Descargar PentestAgent.apk",
    showRepo: false,
    html_url: "https://silicio-sudo.github.io/"
  }
};

/* Paleta por defecto para repos nuevos (se asignan en rotación) */
const AUTO_COLORS = ["#22d3ee", "#a3e635", "#60a5fa", "#fbbf24", "#fb7185", "#a855f7", "#e879f9"];

/* Emoji por palabra clave para repos nuevos sin datos curados */
const AUTO_EMOJI = [
  [/cicl|cycl|gravel|bike|mtb|route|ruta/i, "🚴"],
  [/futbol|football|fútbol|soccer/i, "⚽"],
  [/baloncesto|basket/i, "🏀"],
  [/clima|weather|tiempo|meteo/i, "🌦️"],
  [/gps|map|ruta|track/i, "🗺️"],
  [/seguridad|security|hack|cyber/i, "🛡️"],
  [/app|android|movil/i, "📱"]
];
