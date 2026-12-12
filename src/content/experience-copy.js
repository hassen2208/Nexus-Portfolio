/** Content and language registry; badges and claims intentionally based on evidence. */
export const LANGUAGES = ['en', 'es'];
export const COPY = {
  en: {
    landingLabel:'THE INTERACTIVE PORTFOLIO', landingTitle:'BEYOND', landingAccent:'THE SCREEN.',
    landingIntro:'Software engineering, data analytics, and technology operations—explored through a living 3D world.',
    landingStory:'A portfolio built to explore, not simply scroll.', landingAboutTitle:'THINKING IN SYSTEMS.',
    landingAbout:'I connect software, data and real-world operations to build experiences that work beyond the screen.',
    landingRooms:'EXPLORE THE WORLDS', landingReady:'YOUR EXPERIENCE IS READY', landingLoading:'PREPARING YOUR 3D WORLD',
    landingError:'SOME RESOURCES COULD NOT LOAD', landingErrorHint:'Check your connection and reload the page.',
    landingEnter:'ENTER NEXUS', landingWait:'LOADING WORLD…', landingStatus:'INITIAL EXPERIENCE',
    landingFooter:'DESIGNED & DEVELOPED BY HASSEN ORTIZ', landingHint:'WASD TO MOVE  ·  E TO INTERACT  ·  ESC TO CLOSE',
    systems:'SYSTEMS', analytics:'ANALYTICS', projects:'PROJECTS', room0:'THE NEXUS CORE',
    welcome:'Explore the hub and follow the illuminated paths toward one of the three labs.',
    navHeading:'FIND YOUR WAY', navLeft:'LEFT WING', navCenter:'STRAIGHT AHEAD', navRight:'RIGHT WING',
    help:'CONTROLS', helpTitle:'HOW TO EXPLORE', helpMove:'WASD / arrows · move relative to camera',
    helpRun:'Shift · run', helpCamera:'Drag · orbit / Wheel · zoom',
    helpFocus:'E · inspect nearby console / Escape · leave inspection',
    helpNavigate:'Follow the luminous floor paths to each laboratory.',
    near:'CONSOLE IN RANGE', needNear:'APPROACH THE CONSOLE', action:'PRESS E TO EXPLORE',
    actionWarm:'PRESS E TO VIEW PROJECT', projectInRange:'PROJECT HOLOGRAM NEARBY', exit:'ESC · RETURN TO EXPLORATION',
    firstPerson:'FIRST-PERSON INSPECTION', thirdPerson:'THIRD-PERSON EXPLORATION',
    close:'BACK TO WORLD', previous:'PREVIOUS', next:'NEXT', select:'SELECT A CAPABILITY',
    evidence:'EVIDENCE', tools:'SKILLS & TOOLS', overview:'CASE STUDY',
    capability:'CAPABILITY', project:'PROJECT', progress:'SECTION',
    introLink:'ABOUT', portfolioLink:'DISCIPLINES', contactLink:'LINKEDIN',
    skip:'Skip to 3D experience', controlsMore:'Hold Shift to run. R resets the orbit camera.',
    dynamicLoading:'LOADING A LABORATORY', loadingReady:'READY TO ENTER',
    profileNear:'CAREER STATION IN RANGE', profileAction:'PRESS E TO VIEW RESUME',
    profileTitle:'RESUME & PROFESSIONAL PROFILE', profileHeading:'The person behind the projects.',
    profileDescription:'Explore the experience behind NEXUS: software engineering, data analysis and technology operations. View my current professional résumé or connect with me on LinkedIn.',
    profilePdfNote:'Currently showing the English Product Operations CV (November 2026).',
    profileView:'VIEW PDF', profileDownload:'DOWNLOAD RESUME', profileLinkedIn:'VIEW LINKEDIN',
    soundOn:'ENABLE SOUND', soundOff:'MUTE SOUND',
    profileClose:'CLOSE', profilePreview:'RESUME PREVIEW', profileFallback:'If the preview does not load, open the PDF in a new tab.',
  },
  es: {
    landingLabel:'PORTAFOLIO INTERACTIVO', landingTitle:'MÁS ALLÁ', landingAccent:'DE LA PANTALLA.',
    landingIntro:'Ingeniería de software, analítica de datos y operaciones tecnológicas en un mundo 3D interactivo.',
    landingStory:'Un portafolio para explorar, no solo para desplazarse.', landingAboutTitle:'PENSAR EN SISTEMAS.',
    landingAbout:'Conecto software, datos y operaciones reales para crear experiencias que funcionen más allá de la pantalla.',
    landingRooms:'EXPLORA LOS ENTORNOS', landingReady:'TU EXPERIENCIA ESTÁ LISTA', landingLoading:'PREPARANDO EL MUNDO 3D',
    landingError:'NO SE PUDIERON CARGAR ALGUNOS RECURSOS', landingErrorHint:'Revisa tu conexión y recarga la página.',
    landingEnter:'ENTRAR A NEXUS', landingWait:'CARGANDO MUNDO…', landingStatus:'EXPERIENCIA INICIAL',
    landingFooter:'DISEÑADO Y DESARROLLADO POR HASSEN ORTIZ', landingHint:'WASD PARA MOVERTE  ·  E PARA INTERACTUAR  ·  ESC PARA SALIR',
    systems:'SISTEMAS', analytics:'ANALÍTICA', projects:'PROYECTOS', room0:'EL NÚCLEO NEXUS',
    welcome:'Recorre el núcleo y sigue las rutas luminosas hasta cada laboratorio.',
    navHeading:'ORIENTACIÓN', navLeft:'ALA IZQUIERDA', navCenter:'AL FONDO', navRight:'ALA DERECHA',
    help:'CONTROLES', helpTitle:'CÓMO EXPLORAR', helpMove:'WASD / flechas · movimiento relativo a cámara',
    helpRun:'Shift · correr', helpCamera:'Arrastrar · orbitar / Rueda · zoom',
    helpFocus:'E · inspeccionar consola / Escape · cerrar inspección',
    helpNavigate:'Sigue las rutas luminosas del piso hasta cada laboratorio.',
    near:'CONSOLA CERCANA', needNear:'ACÉRCATE A LA CONSOLA', action:'PRESIONA E PARA EXPLORAR',
    actionWarm:'PRESIONA E PARA VER EL PROYECTO', projectInRange:'HOLOGRAMA DEL PROYECTO CERCA', exit:'ESC · VOLVER A EXPLORAR',
    firstPerson:'INSPECCIÓN EN PRIMERA PERSONA', thirdPerson:'EXPLORACIÓN EN TERCERA PERSONA',
    close:'VOLVER AL MUNDO', previous:'ANTERIOR', next:'SIGUIENTE', select:'SELECCIONA UNA HABILIDAD',
    evidence:'EVIDENCIA', tools:'HABILIDADES Y HERRAMIENTAS', overview:'CASO DE ESTUDIO',
    capability:'HABILIDAD', project:'PROYECTO', progress:'SECCIÓN',
    introLink:'SOBRE MÍ', portfolioLink:'ÁREAS', contactLink:'LINKEDIN',
    skip:'Saltar a la experiencia 3D', controlsMore:'Shift para correr. R centra la cámara de nuevo.',
    dynamicLoading:'CARGANDO LABORATORIO', loadingReady:'LISTO PARA ENTRAR',
    profileNear:'ESTACIÓN PROFESIONAL CERCANA', profileAction:'PRESIONA E PARA VER MI HOJA DE VIDA',
    profileTitle:'HOJA DE VIDA Y PERFIL PROFESIONAL', profileHeading:'Detrás de los proyectos.',
    profileDescription:'Conoce la experiencia detrás de NEXUS: ingeniería de software, analítica y operaciones tecnológicas. Consulta mi hoja de vida profesional o visita mi LinkedIn.',
    profilePdfNote:'Documento disponible en inglés: CV Product Operations (noviembre de 2026).',
    profileView:'VER PDF', profileDownload:'DESCARGAR HOJA DE VIDA', profileLinkedIn:'VER LINKEDIN',
    soundOn:'ACTIVAR SONIDO', soundOff:'SILENCIAR',
    profileClose:'CERRAR', profilePreview:'VISTA PREVIA DEL CV', profileFallback:'Si no carga la vista previa, abre el PDF en otra pestaña.',
  }
};
export const INSPECTION_ANCHORS={
  systems: { position:[-9,2.22,-7.58], eye:[-9,1.72,-4.18], accent:'#51d8ec' },
  data: { position:[0,2.23,-15.25], eye:[-2.6,1.7,-12.45], accent:'#afa0ff' },
  projects: { position:[10.3,2.75,-6.5], eye:[11.65,1.78,-5.32], accent:'#8be7dd' },
};
const systemsEn=[
  {id:'frontend',eyebrow:'FRONTEND / INTERACTION',title:'Interactive web & 3D',body:'I build explorable interfaces where navigation, interaction and visual systems work together.',evidence:'NEXUS: React Three Fiber environments, third-person controls, animated avatar and spatial interfaces.',tags:['React','JavaScript','Three.js','R3F']},
  {id:'architecture',eyebrow:'SOFTWARE DESIGN',title:'Modular architecture',body:'I structure functionality into reusable components and separate application state from real-time scene updates.',evidence:'NEXUS: isolated camera, locomotion, collision and scene logic.',tags:['React hooks','Components','Vite']},
  {id:'integrations',eyebrow:'INTEGRATIONS / OPERATIONS',title:'Technology in production',body:'I support and coordinate technology across restaurant operations, bridging users, platforms and processes.',evidence:'Toast POS, MarketMan and technology workflows for seven restaurant locations.',tags:['Toast POS','MarketMan','Support']},
  {id:'quality',eyebrow:'QUALITY / DELIVERY',title:'Build, test, iterate',body:'I document requirements, validate behavior and improve software through structured delivery cycles.',evidence:'NEXUS: source validation scripts, acceptance criteria and Scrum sprint reviews.',tags:['Git / GitHub','Scrum','QA']},
];
const systemsEs=[
  {id:'frontend',eyebrow:'FRONTEND / INTERACCIÓN',title:'Web interactiva y 3D',body:'Desarrollo interfaces explorables donde navegación, interacción y presentación visual trabajan juntas.',evidence:'NEXUS: entornos con React Three Fiber, controles en tercera persona, avatar animado e interfaces espaciales.',tags:['React','JavaScript','Three.js','R3F']},
  {id:'architecture',eyebrow:'DISEÑO DE SOFTWARE',title:'Arquitectura modular',body:'Organizo funcionalidades en componentes reutilizables y separo el estado de la aplicación de las actualizaciones 3D.',evidence:'NEXUS: cámara, movimiento, colisiones y escenas implementados por módulos.',tags:['React hooks','Componentes','Vite']},
  {id:'integrations',eyebrow:'INTEGRACIONES / OPERACIONES',title:'Tecnología en operación',body:'Coordino soporte e integración tecnológica, conectando personas, plataformas y procesos del negocio.',evidence:'Toast POS, MarketMan y flujos tecnológicos para siete restaurantes.',tags:['Toast POS','MarketMan','Soporte']},
  {id:'quality',eyebrow:'CALIDAD / ENTREGA',title:'Construir, probar, iterar',body:'Documento requisitos, valido comportamientos y mejoro el software a través de ciclos de entrega estructurados.',evidence:'NEXUS: scripts de validación, criterios de aceptación y sprints Scrum.',tags:['Git / GitHub','Scrum','QA']},
];
const dataEn=[
  {id:'sql',eyebrow:'DATA ENGINEERING',title:'SQL & data handling',body:'Querying, cleaning and structuring relational data to answer practical questions with reliable evidence.',evidence:'SQL and Power BI experience in a data analyst role.',tags:['SQL','Data preparation','Relational data']},
  {id:'bi',eyebrow:'BUSINESS INTELLIGENCE',title:'Dashboards that explain',body:'Turning operational metrics into understandable KPIs, dashboards and reporting workflows.',evidence:'Power BI and operational reporting experience.',tags:['Power BI','KPIs','Visualization']},
  {id:'forecast',eyebrow:'RESEARCH IN PROGRESS',title:'Demand forecasting',body:'Exploring forecasts that account for seasonality, weather, holidays and restaurant sales patterns.',evidence:'Ongoing university project: forecasting demand for a restaurant chain.',tags:['Forecasting','Seasonality','Python / ML']},
  {id:'insight',eyebrow:'OPERATIONAL ANALYTICS',title:'From metrics to action',body:'Connecting sales, labor and purchasing information to real operational decisions and process improvements.',evidence:'Experience with Toast POS and MarketMan across seven restaurants.',tags:['Toast POS','MarketMan','Reporting']},
];
const dataEs=[
  {id:'sql',eyebrow:'INGENIERÍA DE DATOS',title:'SQL y preparación de datos',body:'Consulta, limpieza y estructuración de datos relacionales para responder preguntas con evidencia confiable.',evidence:'Experiencia como analista de datos con SQL y Power BI.',tags:['SQL','Preparación','Datos relacionales']},
  {id:'bi',eyebrow:'INTELIGENCIA DE NEGOCIOS',title:'Dashboards que explican',body:'Convierto métricas operativas en KPI, dashboards y procesos de reporte entendibles.',evidence:'Experiencia con Power BI y reportes operativos.',tags:['Power BI','KPI','Visualización']},
  {id:'forecast',eyebrow:'INVESTIGACIÓN EN CURSO',title:'Pronóstico de demanda',body:'Investigo modelos de pronóstico que integren estacionalidad, clima, feriados y patrones de ventas.',evidence:'Proyecto universitario en curso: pronóstico de demanda para restaurantes.',tags:['Pronósticos','Estacionalidad','Python / ML']},
  {id:'insight',eyebrow:'ANALÍTICA OPERATIVA',title:'De métricas a decisiones',body:'Conecto información de ventas, personal y compras con decisiones de operación y mejoras de procesos.',evidence:'Experiencia con Toast POS y MarketMan en siete restaurantes.',tags:['Toast POS','MarketMan','Reportes']},
];
const projectsEn=[
  {id:'ecovision',eyebrow:'PROJECT MANAGEMENT / UNIVERSITY',title:'EcoVision · Project coordination',
   body:'Academic project approached from a project management perspective: organizing scope, planning deliverables, aligning responsibilities and keeping the team focused on milestones.',
   evidence:'University project: project planning, coordination and documentation. Academic scope; no commercial deployment claimed.',
   tags:['Project management','Planning','Team coordination','Scrum']},
  {id:'alfalfa',eyebrow:'TECHNOLOGY OPERATIONS / REAL WORLD',title:'Alfalfa · Multi-location operations',
   body:'Coordinating technology support, operational workflows, staff enablement and platform processes for restaurant teams.',
   evidence:'Hands-on Toast POS support, MarketMan supplier invoices and purchasing workflows across seven restaurant locations.',
   tags:['Toast POS','MarketMan','Operations','Documentation']},
  {id:'thesis',eyebrow:'UNIVERSITY THESIS / IN PROGRESS',title:'Demand forecasting · Research',
   body:'Designing a demand forecasting approach for restaurant operations, considering seasonality, weather, holidays and historic patterns to inform preparation and inventory planning.',
   evidence:'Research and thesis proposal in development. No production predictions or deployed outcomes claimed.',
   tags:['Forecasting','Demand planning','Data analysis','Research']},
];
const projectsEs=[
  {id:'ecovision',eyebrow:'GESTIÓN DE PROYECTOS / UNIVERSIDAD',title:'EcoVision · Coordinación de proyecto',
   body:'Proyecto académico abordado desde la gestión: definir alcance, planear entregables, coordinar responsabilidades y organizar el seguimiento de los hitos del equipo.',
   evidence:'Proyecto universitario: planeación, coordinación y documentación. No se presenta como un producto comercial desplegado.',
   tags:['Gestión de proyectos','Planeación','Coordinación','Scrum']},
  {id:'alfalfa',eyebrow:'OPERACIONES TECNOLÓGICAS / EXPERIENCIA REAL',title:'Alfalfa · Operaciones multisede',
   body:'Coordinación de soporte tecnológico, procesos operativos, capacitación y plataformas de trabajo para equipos de restaurantes.',
   evidence:'Experiencia en Toast POS, facturación de proveedores y compras mediante MarketMan para siete sedes.',
   tags:['Toast POS','MarketMan','Operaciones','Documentación']},
  {id:'thesis',eyebrow:'TRABAJO DE GRADO / EN DESARROLLO',title:'Pronóstico de demanda · Investigación',
   body:'Diseño de un enfoque de pronóstico de demanda para restaurantes considerando estacionalidad, clima, festivos y datos históricos, con aplicaciones potenciales a preparación e inventarios.',
   evidence:'Anteproyecto y trabajo académico en curso. No se afirman resultados predictivos ni despliegues de producción.',
   tags:['Pronósticos','Planeación','Análisis de datos','Investigación']},
];
export const PORTFOLIO={ en:{ systems:systemsEn,data:dataEn,projects:projectsEn }, es:{ systems:systemsEs,data:dataEs,projects:projectsEs } };
export const ROOM_TITLES={en:{systems:'THE BUILDER',data:'THE ANALYST',projects:'THE OPERATOR'},es:{systems:'EL CONSTRUCTOR',data:'EL ANALISTA',projects:'EL GESTOR'}};


export const LANDING_CONTENT = {
  en: {
    aboutTitle: 'ABOUT',
    aboutLead: 'I make complex systems easier to explore, understand and use.',
    aboutPoints: [
      'A Systems Engineering student nearing graduation, I build software with an eye for structure, interaction and the person on the other side of the screen.',
      'My work spans interactive React experiences and analytics, plus hands-on technology operations across seven restaurant locations.',
      'I enjoy the space between disciplines: turning unclear needs into practical solutions, and turning technical details into stories people can follow.'
    ],
    disciplinesTitle: 'DISCIPLINES',
    disciplinesLead: 'Three ways I approach a challenge.',
    disciplines: [
      { id: '01', title: 'Build experiences', body: 'React, JavaScript and 3D interfaces—modular systems, thoughtful interactions and accessible exploration.' },
      { id: '02', title: 'Find the signal', body: 'SQL, Power BI and analytical reasoning—connecting data to decisions through clear, useful reporting.' },
      { id: '03', title: 'Make it work', body: 'Technology operations and project coordination—supporting people, processes and platforms in the real world.' },
    ],
  },
  es: {
    aboutTitle: 'SOBRE MÍ',
    aboutLead: 'Convierto sistemas complejos en experiencias más fáciles de explorar, entender y utilizar.',
    aboutPoints: [
      'Soy estudiante de Ingeniería de Sistemas próximo a graduarme. Desarrollo software pensando en su estructura, su interacción y las personas que lo utilizarán.',
      'Combino experiencias interactivas con React y analítica de datos, además de trabajo directo en operaciones tecnológicas para siete sedes de restaurantes.',
      'Me interesa conectar disciplinas: transformar necesidades poco claras en soluciones concretas y comunicar conceptos técnicos de manera comprensible.'
    ],
    disciplinesTitle: 'DISCIPLINAS',
    disciplinesLead: 'Tres maneras de abordar un desafío.',
    disciplines: [
      { id: '01', title: 'Crear experiencias', body: 'React, JavaScript e interfaces 3D: sistemas modulares, interacciones cuidadas y exploración accesible.' },
      { id: '02', title: 'Encontrar el patrón', body: 'SQL, Power BI y análisis: conectar información con decisiones mediante reportes claros y útiles.' },
      { id: '03', title: 'Hacer que funcione', body: 'Operaciones tecnológicas y coordinación de proyectos: integrar personas, procesos y plataformas reales.' },
    ],
  },
};
