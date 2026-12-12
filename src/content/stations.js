/** World units are approximately metres; coordinate system Y up, negative Z toward laboratories. */
export const STATIONS = [
  { id: 'systems', number: '01', name: 'Systems & Architecture', shortName: 'Systems', persona: 'THE BUILDER', accent: '#64e3f8', position: [-9,0,-7], readiness: 'interactive', backlog: ['NEX-008','NEX-009','NEX-010','NEX-011'] },
  { id: 'data', number: '02', name: 'NEXUS Analytics', shortName: 'Analytics', persona: 'THE ANALYST', accent: '#ab9cf5', position: [0,0,-14], readiness: 'interactive', backlog: ['NEX-012'] },
  { id: 'projects', number: '03', name: 'NEXUS Warm / Project Management', shortName: 'Warm', persona: 'THE OPERATOR', accent: '#f0b579', position: [12.5,0,-7], readiness: 'environment + prototype', backlog: ['NEX-013','NEX-015'] },
];
/** Verified capabilities shown in the contextual Systems / The Builder console.
 * Keep claims grounded in implemented NEXUS features and real platform work.
 */
export const SYSTEM_NODES = [
  {
    id: 'frontend', order: '01', label: 'FRONTEND + 3D',
    headline: 'INTERACTIVE WEB EXPERIENCES',
    responsibility: 'Building React interfaces and real-time 3D interactions that visitors can navigate and explore.',
    proof: 'NEXUS: third-person navigation, animated avatars and spatial UI.',
    technologies: ['React', 'JavaScript', 'Three.js', 'React Three Fiber']
  },
  {
    id: 'architecture', order: '02', label: 'APP ARCHITECTURE',
    headline: 'MODULAR SYSTEM DESIGN',
    responsibility: 'Organizing reusable components, application state, scene logic and interactive user flows.',
    proof: 'NEXUS: separate controls, camera, world rules and 3D layers.',
    technologies: ['React hooks', 'Component design', 'Vite']
  },
  {
    id: 'integrations', order: '03', label: 'TECH OPERATIONS',
    headline: 'SYSTEMS IN REAL OPERATIONS',
    responsibility: 'Supporting Toast POS, MarketMan processes and technology coordination across seven restaurant locations.',
    proof: 'Experience: POS support, purchasing workflows and staff enablement.',
    technologies: ['Toast POS', 'MarketMan', 'Operational workflows']
  },
  {
    id: 'quality', order: '04', label: 'QUALITY + DELIVERY',
    headline: 'BUILD, TEST, ITERATE',
    responsibility: 'Defining requirements, documenting decisions, testing interactions and refining features through sprints.',
    proof: 'NEXUS: navigation, collision and avatar validation scripts.',
    technologies: ['Git / GitHub', 'Scrum', 'Node.js checks']
  }
];
/** Evidence-led analytics capabilities; avoid presenting research as deployed work. */
export const ANALYTICS_SKILLS = [
  {
    id: 'sql', order: '01', label: 'SQL + DATA', headline: 'QUERY / CLEAN / STRUCTURE',
    detail: 'Working with relational datasets, SQL queries and repeatable data preparation to answer operational questions.',
    evidence: 'Data Analyst work: SQL and Power BI for reporting.',
    tags: ['SQL', 'Data preparation', 'Relational data'],
    wall: 'left-front',
  },
  {
    id: 'bi', order: '02', label: 'BI + DASHBOARDS', headline: 'VISUALIZE WHAT MATTERS',
    detail: 'Organizing KPIs, reports and interactive visualizations so stakeholders can understand performance and take action.',
    evidence: 'Power BI experience and operational reporting.',
    tags: ['Power BI', 'KPIs', 'Data visualization'],
    wall: 'right-front',
  },
  {
    id: 'forecast', order: '03', label: 'FORECASTING', headline: 'FROM TRENDS TO PLANS',
    detail: 'Studying demand prediction using seasonality, holidays, weather and operational patterns. Research in progress.',
    evidence: 'University capstone: restaurant demand forecasting (ongoing).',
    tags: ['Forecasting', 'Seasonality', 'Python / ML'],
    wall: 'left-back',
  },
  {
    id: 'insight', order: '04', label: 'OPERATIONS DATA', headline: 'MEASURE / IMPROVE / DELIVER',
    detail: 'Connecting sales, labor and purchasing data to practical workflow decisions across multiple restaurant locations.',
    evidence: 'Toast POS and MarketMan workflows across seven locations.',
    tags: ['Toast POS', 'MarketMan', 'Reporting'],
    wall: 'right-back',
  },
];
export const PLAYER_SPAWN = [-2.4,0,4.5];
export const WALK_SPEED = 3.5;
export const RUN_SPEED = 5.2;
export const WORLD_BOUNDS = {minX:-13.6,maxX:17.65,minZ:-20.8,maxZ:10.8};
