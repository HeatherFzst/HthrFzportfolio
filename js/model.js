/* =====================================================================
   MODEL — the data and state of the app. Never touches the DOM.
   Edit your content here: featured projects, skills, image overrides.
   ===================================================================== */

const Model = {

  // App state (read/written by the Controller, displayed by the View)
  state: {
    screen: "home",        // which screen is showing
    menuIndex: 0,          // selected item on the home menu
    skillsBuilt: false,
    currentAlbum: "comiccon",
    photoIndices: {
      comiccon: 0,
      miku: 0
    }
  },

  featured: [
    {
      title: "Rosa Azul",
      tag: "Floración interactiva",
      color: "#00d2ff",
      live: true,
      url: "https://github.com/HeatherFzst/rosa-azul",
      cta: "Ver en GitHub →",
      img: "assets/projects/rosa_azul.png",
      desc: "Experiencia poética e interactiva con animación orgánica de florecimiento pétalo a pétalo, tipografía dorada y detalles celestiales."
    },
    {
      title: "Forma 3D Platform",
      tag: "Three.js / React",
      color: "#3b82f6",
      live: false,
      url: "https://github.com/HeatherFzst/model3d-platform",
      cta: "Ver en GitHub →",
      img: "assets/projects/model3d.png",
      desc: "Plataforma web profesional para gestión y visualización de modelos 3D, proyectos y multimedia con Three.js, React y panel de control."
    },
    {
      title: "Microcréditos Web",
      tag: "FinTech / Flask",
      color: "#00e5a3",
      live: false,
      url: "https://github.com/HeatherFzst/microcreditos_web",
      cta: "Ver en GitHub →",
      img: "assets/projects/microcreditos.png",
      desc: "Sistema web de gestión de microcréditos y solicitudes para jóvenes emprendedores desarrollado en Python/Flask y SQLite (UNITEC)."
    },
    {
      title: "Flores Amarillas",
      tag: "Dedicatoria SVG",
      color: "#ffd700",
      live: false,
      url: "https://github.com/HeatherFzst/Byron",
      cta: "Ver en GitHub →",
      img: "assets/projects/flores_amarillas.png",
      desc: "Dedicatoria interactiva con animación vectorial SVG de girasoles floreciendo bajo el cielo estrellado y tarjeta de mensaje personalizable."
    }
  ],

  p3rStats: {
    developerName: "Josue Tejeda",
    title: "DESARROLLADOR FULL-STACK Y CREATIVO",
    badge: "INGENIERO",
    level: 99,
    metrics: [
      { id: "code", label: "CÓDIGO", name: "Tecnología full-stack", val: 96, max: 100 },
      { id: "arch", label: "ARQ", name: "Diseño de sistemas", val: 93, max: 100 }
    ],
    arcana: {
      name: "El creador",
      specialty: "Full-Stack, 3D interactivo y ecosistema multimedia"
    },
    // Core Tech Stack (Columna 1)
    techStack: [
      {
        id: "python",
        name: "Python y Flask",
        sub: "Backend y BD relacional",
        element: "ELEC",
        color: "#00d2ff",
        level: 5,
        max: 5,
        rank: "RANGO MÁX",
        techs: ["Flask", "SQLAlchemy", "REST APIs", "SQLite", "ReportLab"],
        desc: "Desarrollo de servicios backend robustos, modelado de bases de datos relacionales y generación automatizada de reportes empresariales."
      },
      {
        id: "javascript",
        name: "JavaScript y Web",
        sub: "Motor frontend moderno",
        element: "FIRE",
        color: "#ff7700",
        level: 5,
        max: 5,
        rank: "RANGO MÁX",
        techs: ["Vanilla ES6+", "Motor DOM", "Vite", "MVC Architecture", "Async/Await"],
        desc: "Arquitectura reactiva sin sobrecarga de dependencias, diseño modular de alta fidelidad visual y control dinámico de estados."
      },
      {
        id: "threejs",
        name: "Three.js y web 3D",
        sub: "Plataformas 3D interactivas",
        element: "ICE",
        color: "#7be0ff",
        level: 4,
        max: 5,
        rank: "RANGO 4",
        techs: ["Three.js", "WebGL", "OrbitControls", "Pipeline de assets 3D", "React 3D"],
        desc: "Visualización inmersiva en tiempo real, renderizado de mallas 3D complejas en el navegador y control de cámaras interactivas."
      },
      {
        id: "svg_anim",
        name: "Vectores y efectos de movimiento",
        sub: "Floración orgánica SVG",
        element: "WIND",
        color: "#00e5a3",
        level: 5,
        max: 5,
        rank: "RANGO MÁX",
        techs: ["SVG Paths", "CSS Keyframes", "Cubic Bézier", "Canvas 2D", "Partículas"],
        desc: "Animación procedural de alta precisión, efectos botánicos pétalo a pétalo y sincronización cinemática de interfaces interactivas."
      }
    ],
    // Multidisciplinary & Systems (Columna 2)
    multidisciplinary: [
      {
        id: "fotografia",
        name: "Fotografía y color",
        sub: "Composición y revelado",
        element: "BLESS",
        color: "#ffd700",
        level: 5,
        max: 5,
        rank: "RANGO 5",
        techs: ["Sony ZV-1", "Canon T6i", "Lightroom", "Gradación de color", "Encuadres"],
        desc: "Dominio de óptica fotográfica, revelado estético de curvas de tonos, composición cinematográfica y producción audiovisual."
      },
      {
        id: "hardware",
        name: "Hardware y sistemas",
        sub: "Arquitectura y diagnóstico",
        element: "STRIKE",
        color: "#e2e8f0",
        level: 4,
        max: 5,
        rank: "RANGO 4",
        techs: ["Intervención de Equipos", "Diagnóstico", "Benchmarking", "Optimización"],
        desc: "Mantenimiento preventivo y correctivo, expansión física de componentes y optimización de arquitectura de hardware."
      },
      {
        id: "ai_workflows",
        name: "IA y prompting",
        sub: "Ingeniería de Flujos con IA",
        element: "ALMIGHTY",
        color: "#c084fc",
        level: 5,
        max: 5,
        rank: "RANGO MÁX",
        techs: ["MCP Servers", "Programación en pareja", "Automatización", "Ajuste de modelos"],
        desc: "Integración de protocolos de contexto (MCP), aceleración de desarrollo y resolución de problemas complejos asistidos por IA."
      },
      {
        id: "git_deploy",
        name: "DevOps y control",
        sub: "Git, Railway y Vercel",
        element: "SUPPORT",
        color: "#38bdf8",
        level: 4,
        max: 5,
        rank: "RANGO 4",
        techs: ["Git / GitHub", "Railway", "Vercel", "Docker / Procfile", "CI/CD"],
        desc: "Gestión rigurosa de versiones, empaquetado de producción y despliegue automatizado en entornos cloud modernos."
      }
    ]
  },
  albums: {
  "comiccon": {
    "id": "comiccon",
    "title": "COMIC CON 2026",
    "tag": "ARCHIVO ESPECIAL",
    "subtitle": "HONDURAS // INVITADO ESPECIAL",
    "photos": [
      {
        "index": 1,
        "code": "DSC07527",
        "title": "COMIC CON 2026 // DSC07527",
        "file": "01_DSC07527.jpg",
        "webPath": "assets/fotografia/01_DSC07527.jpg",
        "thumbPath": "assets/fotografia/thumbs/01_DSC07527.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 2,
        "code": "DSC07565",
        "title": "COMIC CON 2026 // DSC07565",
        "file": "02_DSC07565.jpg",
        "webPath": "assets/fotografia/02_DSC07565.jpg",
        "thumbPath": "assets/fotografia/thumbs/02_DSC07565.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 3,
        "code": "DSC07624",
        "title": "COMIC CON 2026 // DSC07624",
        "file": "03_DSC07624.jpg",
        "webPath": "assets/fotografia/03_DSC07624.jpg",
        "thumbPath": "assets/fotografia/thumbs/03_DSC07624.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 4,
        "code": "DSC07248",
        "title": "COMIC CON 2026 // DSC07248",
        "file": "04_DSC07248.jpg",
        "webPath": "assets/fotografia/04_DSC07248.jpg",
        "thumbPath": "assets/fotografia/thumbs/04_DSC07248.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 5,
        "code": "DSC07263",
        "title": "COMIC CON 2026 // DSC07263",
        "file": "05_DSC07263.jpg",
        "webPath": "assets/fotografia/05_DSC07263.jpg",
        "thumbPath": "assets/fotografia/thumbs/05_DSC07263.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 6,
        "code": "DSC07277",
        "title": "COMIC CON 2026 // DSC07277",
        "file": "06_DSC07277.jpg",
        "webPath": "assets/fotografia/06_DSC07277.jpg",
        "thumbPath": "assets/fotografia/thumbs/06_DSC07277.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 7,
        "code": "DSC07280",
        "title": "COMIC CON 2026 // DSC07280",
        "file": "07_DSC07280.jpg",
        "webPath": "assets/fotografia/07_DSC07280.jpg",
        "thumbPath": "assets/fotografia/thumbs/07_DSC07280.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 8,
        "code": "DSC07294",
        "title": "COMIC CON 2026 // DSC07294",
        "file": "08_DSC07294.jpg",
        "webPath": "assets/fotografia/08_DSC07294.jpg",
        "thumbPath": "assets/fotografia/thumbs/08_DSC07294.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 9,
        "code": "DSC07299",
        "title": "COMIC CON 2026 // DSC07299",
        "file": "09_DSC07299.jpg",
        "webPath": "assets/fotografia/09_DSC07299.jpg",
        "thumbPath": "assets/fotografia/thumbs/09_DSC07299.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 10,
        "code": "DSC07309",
        "title": "COMIC CON 2026 // DSC07309",
        "file": "10_DSC07309.jpg",
        "webPath": "assets/fotografia/10_DSC07309.jpg",
        "thumbPath": "assets/fotografia/thumbs/10_DSC07309.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 11,
        "code": "DSC07310",
        "title": "COMIC CON 2026 // DSC07310",
        "file": "11_DSC07310.jpg",
        "webPath": "assets/fotografia/11_DSC07310.jpg",
        "thumbPath": "assets/fotografia/thumbs/11_DSC07310.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 12,
        "code": "DSC07320",
        "title": "COMIC CON 2026 // DSC07320",
        "file": "12_DSC07320.jpg",
        "webPath": "assets/fotografia/12_DSC07320.jpg",
        "thumbPath": "assets/fotografia/thumbs/12_DSC07320.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 13,
        "code": "DSC07333",
        "title": "COMIC CON 2026 // DSC07333",
        "file": "13_DSC07333.jpg",
        "webPath": "assets/fotografia/13_DSC07333.jpg",
        "thumbPath": "assets/fotografia/thumbs/13_DSC07333.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 14,
        "code": "DSC07339",
        "title": "COMIC CON 2026 // DSC07339",
        "file": "14_DSC07339.jpg",
        "webPath": "assets/fotografia/14_DSC07339.jpg",
        "thumbPath": "assets/fotografia/thumbs/14_DSC07339.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 15,
        "code": "DSC07344",
        "title": "COMIC CON 2026 // DSC07344",
        "file": "15_DSC07344.jpg",
        "webPath": "assets/fotografia/15_DSC07344.jpg",
        "thumbPath": "assets/fotografia/thumbs/15_DSC07344.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 16,
        "code": "DSC07352",
        "title": "COMIC CON 2026 // DSC07352",
        "file": "16_DSC07352.jpg",
        "webPath": "assets/fotografia/16_DSC07352.jpg",
        "thumbPath": "assets/fotografia/thumbs/16_DSC07352.jpg",
        "width": 1599,
        "height": 1068
      },
      {
        "index": 17,
        "code": "DSC07361",
        "title": "COMIC CON 2026 // DSC07361",
        "file": "17_DSC07361.jpg",
        "webPath": "assets/fotografia/17_DSC07361.jpg",
        "thumbPath": "assets/fotografia/thumbs/17_DSC07361.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 18,
        "code": "DSC07367",
        "title": "COMIC CON 2026 // DSC07367",
        "file": "18_DSC07367.jpg",
        "webPath": "assets/fotografia/18_DSC07367.jpg",
        "thumbPath": "assets/fotografia/thumbs/18_DSC07367.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 19,
        "code": "DSC07381",
        "title": "COMIC CON 2026 // DSC07381",
        "file": "19_DSC07381.jpg",
        "webPath": "assets/fotografia/19_DSC07381.jpg",
        "thumbPath": "assets/fotografia/thumbs/19_DSC07381.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 20,
        "code": "DSC07394",
        "title": "COMIC CON 2026 // DSC07394",
        "file": "20_DSC07394.jpg",
        "webPath": "assets/fotografia/20_DSC07394.jpg",
        "thumbPath": "assets/fotografia/thumbs/20_DSC07394.jpg",
        "width": 1599,
        "height": 1068
      },
      {
        "index": 21,
        "code": "DSC07442",
        "title": "COMIC CON 2026 // DSC07442",
        "file": "21_DSC07442.jpg",
        "webPath": "assets/fotografia/21_DSC07442.jpg",
        "thumbPath": "assets/fotografia/thumbs/21_DSC07442.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 22,
        "code": "DSC07446",
        "title": "COMIC CON 2026 // DSC07446",
        "file": "22_DSC07446.jpg",
        "webPath": "assets/fotografia/22_DSC07446.jpg",
        "thumbPath": "assets/fotografia/thumbs/22_DSC07446.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 23,
        "code": "DSC07463",
        "title": "COMIC CON 2026 // DSC07463",
        "file": "23_DSC07463.jpg",
        "webPath": "assets/fotografia/23_DSC07463.jpg",
        "thumbPath": "assets/fotografia/thumbs/23_DSC07463.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 24,
        "code": "DSC07473",
        "title": "COMIC CON 2026 // DSC07473",
        "file": "24_DSC07473.jpg",
        "webPath": "assets/fotografia/24_DSC07473.jpg",
        "thumbPath": "assets/fotografia/thumbs/24_DSC07473.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 25,
        "code": "DSC07476",
        "title": "COMIC CON 2026 // DSC07476",
        "file": "25_DSC07476.jpg",
        "webPath": "assets/fotografia/25_DSC07476.jpg",
        "thumbPath": "assets/fotografia/thumbs/25_DSC07476.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 26,
        "code": "DSC07485",
        "title": "COMIC CON 2026 // DSC07485",
        "file": "26_DSC07485.jpg",
        "webPath": "assets/fotografia/26_DSC07485.jpg",
        "thumbPath": "assets/fotografia/thumbs/26_DSC07485.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 27,
        "code": "DSC07494",
        "title": "COMIC CON 2026 // DSC07494",
        "file": "27_DSC07494.jpg",
        "webPath": "assets/fotografia/27_DSC07494.jpg",
        "thumbPath": "assets/fotografia/thumbs/27_DSC07494.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 28,
        "code": "DSC07505",
        "title": "COMIC CON 2026 // DSC07505",
        "file": "28_DSC07505.jpg",
        "webPath": "assets/fotografia/28_DSC07505.jpg",
        "thumbPath": "assets/fotografia/thumbs/28_DSC07505.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 29,
        "code": "DSC07511",
        "title": "COMIC CON 2026 // DSC07511",
        "file": "29_DSC07511.jpg",
        "webPath": "assets/fotografia/29_DSC07511.jpg",
        "thumbPath": "assets/fotografia/thumbs/29_DSC07511.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 30,
        "code": "DSC07515",
        "title": "COMIC CON 2026 // DSC07515",
        "file": "30_DSC07515.jpg",
        "webPath": "assets/fotografia/30_DSC07515.jpg",
        "thumbPath": "assets/fotografia/thumbs/30_DSC07515.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 31,
        "code": "DSC07533",
        "title": "COMIC CON 2026 // DSC07533",
        "file": "31_DSC07533.jpg",
        "webPath": "assets/fotografia/31_DSC07533.jpg",
        "thumbPath": "assets/fotografia/thumbs/31_DSC07533.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 32,
        "code": "DSC07545",
        "title": "COMIC CON 2026 // DSC07545",
        "file": "32_DSC07545.jpg",
        "webPath": "assets/fotografia/32_DSC07545.jpg",
        "thumbPath": "assets/fotografia/thumbs/32_DSC07545.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 33,
        "code": "DSC07550",
        "title": "COMIC CON 2026 // DSC07550",
        "file": "33_DSC07550.jpg",
        "webPath": "assets/fotografia/33_DSC07550.jpg",
        "thumbPath": "assets/fotografia/thumbs/33_DSC07550.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 34,
        "code": "DSC07558",
        "title": "COMIC CON 2026 // DSC07558",
        "file": "34_DSC07558.jpg",
        "webPath": "assets/fotografia/34_DSC07558.jpg",
        "thumbPath": "assets/fotografia/thumbs/34_DSC07558.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 35,
        "code": "DSC07568",
        "title": "COMIC CON 2026 // DSC07568",
        "file": "35_DSC07568.jpg",
        "webPath": "assets/fotografia/35_DSC07568.jpg",
        "thumbPath": "assets/fotografia/thumbs/35_DSC07568.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 36,
        "code": "DSC07580",
        "title": "COMIC CON 2026 // DSC07580",
        "file": "36_DSC07580.jpg",
        "webPath": "assets/fotografia/36_DSC07580.jpg",
        "thumbPath": "assets/fotografia/thumbs/36_DSC07580.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 37,
        "code": "DSC07591",
        "title": "COMIC CON 2026 // DSC07591",
        "file": "37_DSC07591.jpg",
        "webPath": "assets/fotografia/37_DSC07591.jpg",
        "thumbPath": "assets/fotografia/thumbs/37_DSC07591.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 38,
        "code": "DSC07592",
        "title": "COMIC CON 2026 // DSC07592",
        "file": "38_DSC07592.jpg",
        "webPath": "assets/fotografia/38_DSC07592.jpg",
        "thumbPath": "assets/fotografia/thumbs/38_DSC07592.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 39,
        "code": "DSC07603",
        "title": "COMIC CON 2026 // DSC07603",
        "file": "39_DSC07603.jpg",
        "webPath": "assets/fotografia/39_DSC07603.jpg",
        "thumbPath": "assets/fotografia/thumbs/39_DSC07603.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 40,
        "code": "DSC07605",
        "title": "COMIC CON 2026 // DSC07605",
        "file": "40_DSC07605.jpg",
        "webPath": "assets/fotografia/40_DSC07605.jpg",
        "thumbPath": "assets/fotografia/thumbs/40_DSC07605.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 41,
        "code": "DSC07615",
        "title": "COMIC CON 2026 // DSC07615",
        "file": "41_DSC07615.jpg",
        "webPath": "assets/fotografia/41_DSC07615.jpg",
        "thumbPath": "assets/fotografia/thumbs/41_DSC07615.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 42,
        "code": "DSC07619",
        "title": "COMIC CON 2026 // DSC07619",
        "file": "42_DSC07619.jpg",
        "webPath": "assets/fotografia/42_DSC07619.jpg",
        "thumbPath": "assets/fotografia/thumbs/42_DSC07619.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 43,
        "code": "DSC07649",
        "title": "COMIC CON 2026 // DSC07649",
        "file": "43_DSC07649.jpg",
        "webPath": "assets/fotografia/43_DSC07649.jpg",
        "thumbPath": "assets/fotografia/thumbs/43_DSC07649.jpg",
        "width": 1068,
        "height": 1599
      },
      {
        "index": 44,
        "code": "DSC07660",
        "title": "COMIC CON 2026 // DSC07660",
        "file": "44_DSC07660.jpg",
        "webPath": "assets/fotografia/44_DSC07660.jpg",
        "thumbPath": "assets/fotografia/thumbs/44_DSC07660.jpg",
        "width": 1599,
        "height": 1068
      },
      {
        "index": 45,
        "code": "DSC07752",
        "title": "COMIC CON 2026 // DSC07752",
        "file": "45_DSC07752.jpg",
        "webPath": "assets/fotografia/45_DSC07752.jpg",
        "thumbPath": "assets/fotografia/thumbs/45_DSC07752.jpg",
        "width": 1068,
        "height": 1599
      }
    ]
  },
  "miku": {
    "id": "miku",
    "title": "PELUCHE MIKU",
    "tag": "ARCHIVO DE PELUCHE",
    "subtitle": "HATSUNE MIKU // EXCLUSIVO",
    "photos": [
      {
        "index": 1,
        "code": "DSC09972",
        "file": "01_DSC09972.jpg",
        "webPath": "assets/fotografia/miku/01_DSC09972.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/01_DSC09972.jpg",
        "width": 1600,
        "height": 1069
      },
      {
        "index": 2,
        "code": "DSC09990",
        "file": "02_DSC09990.jpg",
        "webPath": "assets/fotografia/miku/02_DSC09990.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/02_DSC09990.jpg",
        "width": 1069,
        "height": 1600
      },
      {
        "index": 3,
        "code": "DSC09996",
        "file": "03_DSC09996.jpg",
        "webPath": "assets/fotografia/miku/03_DSC09996.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/03_DSC09996.jpg",
        "width": 1069,
        "height": 1600
      },
      {
        "index": 4,
        "code": "DSC09998",
        "file": "04_DSC09998.jpg",
        "webPath": "assets/fotografia/miku/04_DSC09998.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/04_DSC09998.jpg",
        "width": 1069,
        "height": 1600
      },
      {
        "index": 5,
        "code": "IMG_9655",
        "file": "05_IMG_9655.jpg",
        "webPath": "assets/fotografia/miku/05_IMG_9655.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/05_IMG_9655.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 6,
        "code": "IMG_9660",
        "file": "06_IMG_9660.jpg",
        "webPath": "assets/fotografia/miku/06_IMG_9660.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/06_IMG_9660.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 7,
        "code": "IMG_9661",
        "file": "07_IMG_9661.jpg",
        "webPath": "assets/fotografia/miku/07_IMG_9661.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/07_IMG_9661.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 8,
        "code": "IMG_9672",
        "file": "08_IMG_9672.jpg",
        "webPath": "assets/fotografia/miku/08_IMG_9672.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/08_IMG_9672.jpg",
        "width": 1600,
        "height": 1068
      },
      {
        "index": 9,
        "code": "IMG_9749",
        "file": "09_IMG_9749.jpg",
        "webPath": "assets/fotografia/miku/09_IMG_9749.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/09_IMG_9749.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 10,
        "code": "IMG_9761",
        "file": "10_IMG_9761.jpg",
        "webPath": "assets/fotografia/miku/10_IMG_9761.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/10_IMG_9761.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 11,
        "code": "IMG_9766",
        "file": "11_IMG_9766.jpg",
        "webPath": "assets/fotografia/miku/11_IMG_9766.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/11_IMG_9766.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 12,
        "code": "IMG_9769",
        "file": "12_IMG_9769.jpg",
        "webPath": "assets/fotografia/miku/12_IMG_9769.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/12_IMG_9769.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 13,
        "code": "IMG_9779",
        "file": "13_IMG_9779.jpg",
        "webPath": "assets/fotografia/miku/13_IMG_9779.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/13_IMG_9779.jpg",
        "width": 1600,
        "height": 1068
      },
      {
        "index": 14,
        "code": "IMG_9791",
        "file": "14_IMG_9791.jpg",
        "webPath": "assets/fotografia/miku/14_IMG_9791.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/14_IMG_9791.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 15,
        "code": "IMG_9795",
        "file": "15_IMG_9795.jpg",
        "webPath": "assets/fotografia/miku/15_IMG_9795.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/15_IMG_9795.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 16,
        "code": "IMG_9808",
        "file": "16_IMG_9808.jpg",
        "webPath": "assets/fotografia/miku/16_IMG_9808.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/16_IMG_9808.jpg",
        "width": 1600,
        "height": 1068
      },
      {
        "index": 17,
        "code": "IMG_9865",
        "file": "17_IMG_9865.jpg",
        "webPath": "assets/fotografia/miku/17_IMG_9865.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/17_IMG_9865.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 18,
        "code": "IMG_9868",
        "file": "18_IMG_9868.jpg",
        "webPath": "assets/fotografia/miku/18_IMG_9868.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/18_IMG_9868.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 19,
        "code": "IMG_9879",
        "file": "19_IMG_9879.jpg",
        "webPath": "assets/fotografia/miku/19_IMG_9879.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/19_IMG_9879.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 20,
        "code": "IMG_9881",
        "file": "20_IMG_9881.jpg",
        "webPath": "assets/fotografia/miku/20_IMG_9881.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/20_IMG_9881.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 21,
        "code": "IMG_9883",
        "file": "21_IMG_9883.jpg",
        "webPath": "assets/fotografia/miku/21_IMG_9883.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/21_IMG_9883.jpg",
        "width": 1068,
        "height": 1600
      },
      {
        "index": 22,
        "code": "IMG_9907",
        "file": "22_IMG_9907.jpg",
        "webPath": "assets/fotografia/miku/22_IMG_9907.jpg",
        "thumbPath": "assets/fotografia/miku/thumbs/22_IMG_9907.jpg",
        "width": 1068,
        "height": 1600
      }
    ]
  }
},

  get currentAlbumData() {
    return this.albums[this.state.currentAlbum];
  },

  get currentPhotos() {
    return this.currentAlbumData.photos;
  },

  get currentPhotoIndex() {
    return this.state.photoIndices[this.state.currentAlbum] || 0;
  },

  set currentPhotoIndex(idx) {
    this.state.photoIndices[this.state.currentAlbum] = idx;
  },

  // Backward compatibility
  get photos() {
    return this.currentPhotos;
  }
};
