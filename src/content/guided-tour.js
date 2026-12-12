/** Camera viewpoints are deliberate, readable vantages INSIDE the modeled rooms.
 * Tour does not teleport the avatar, so free exploration resumes at the exact
 * saved player location. Movement stops while tour is active.
 */
export const TOUR_STOPS = [
  { id:'intro', room:null, duration:13000, eye:[2.5,2.7,7.6], target:[0,2.55,5.1], accent:'#9ee7ea' },
  { id:'systems', room:'systems', duration:15000, eye:[-8.35,2.15,-4.35], target:[-9,2.15,-7.58], accent:'#5fe8ff' },
  { id:'data', room:'data', duration:17000, eye:[-3.05,2.5,-13.45], target:[0,2.9,-15.25], accent:'#b4a2ff' },
  { id:'projects', room:'projects', duration:17000, eye:[12.15,2.5,-4.15], target:[12.5,2.5,-8.3], accent:'#f4ba7f' },
  { id:'finish', room:null, duration:12000, eye:[1.4,2.25,6.45], target:[0,2.2,5.0], accent:'#a1f6f3' },
];

export const TOUR_COPY = {
  en: {
    eyebrow:'NEXUS / GUIDED EXPERIENCE', next:'NEXT', previous:'BACK', pause:'PAUSE', resume:'RESUME', exit:'BACK TO LANDING', finishLabel:'FINISH & RETURN HOME', skip:'EXIT TO LANDING', note:'Automatic guided tour · Ends on the NEXUS landing page.',
    intro:{kicker:'01 / INTRODUCTION',title:'Welcome to NEXUS',body:'Meet the person behind the work. This spatial portfolio brings together software engineering, data and real-world technology operations.',tags:['Bilingual','Software engineering','Systems thinking']},
    systems:{kicker:'02 / THE BUILDER',title:'I build systems people can use',body:'I design interactive software, structure React components, and connect technical decisions to clear user experiences. NEXUS itself is a living example.',tags:['React + Three.js','Architecture','Real-time UX']},
    data:{kicker:'03 / THE ANALYST',title:'From complexity to clarity',body:'SQL, Power BI and operational reporting help me turn scattered information into decisions. The rotating data core represents an ongoing academic forecasting exploration.',tags:['SQL','Power BI','Forecasting research']},
    projects:{kicker:'04 / THE OPERATOR',title:'Ideas delivered with purpose',body:'EcoVision highlights academic project coordination; Alfalfa shows hands-on technology operations across seven locations; my thesis is demand-forecasting research in progress.',tags:['EcoVision','Alfalfa','Thesis in progress']},
    finish:{kicker:'05 / YOUR NEXT CONNECTION',title:'Continue the conversation',body:'This guided visit ends at the NEXUS landing. From there, enter the world freely to inspect the CV hologram, visit the three rooms, or reach out on LinkedIn.',tags:['Explore','CV + LinkedIn','Case studies']},
  },
  es: {
    eyebrow:'NEXUS / RECORRIDO GUIADO',next:'SIGUIENTE',previous:'ATRÁS',pause:'PAUSAR',resume:'REANUDAR',exit:'VOLVER AL INICIO',finishLabel:'FINALIZAR Y VOLVER',skip:'SALIR AL LANDING',note:'Recorrido automático · Al terminar regresas a la portada NEXUS.',
    intro:{kicker:'01 / INTRODUCCIÓN',title:'Bienvenido a NEXUS',body:'Conoce a la persona detrás de los proyectos. Este portafolio espacial reúne ingeniería de software, análisis de datos y tecnología operativa.',tags:['Bilingüe','Ingeniería de software','Pensamiento sistémico']},
    systems:{kicker:'02 / EL CONSTRUCTOR',title:'Software que las personas pueden utilizar',body:'Desarrollo interfaces interactivas, estructuro componentes React y conecto decisiones técnicas con experiencias claras. NEXUS es una muestra práctica.',tags:['React + Three.js','Arquitectura','UX en tiempo real']},
    data:{kicker:'03 / EL ANALISTA',title:'De la complejidad a la claridad',body:'SQL, Power BI y reportes operativos me permiten transformar información en decisiones. El núcleo giratorio representa la exploración académica en pronósticos.',tags:['SQL','Power BI','Investigación en pronósticos']},
    projects:{kicker:'04 / EL GESTOR',title:'Ideas convertidas en entregables',body:'EcoVision muestra coordinación académica; Alfalfa demuestra operaciones tecnológicas en siete sedes; mi tesis investiga pronósticos de demanda y sigue en desarrollo.',tags:['EcoVision','Alfalfa','Tesis en curso']},
    finish:{kicker:'05 / CONECTEMOS',title:'Continúa la conversación',body:'Este recorrido termina en la portada de NEXUS. Desde allí puedes volver a entrar, recorrer las tres salas, consultar el CV holográfico o visitar LinkedIn.',tags:['Explorar','CV + LinkedIn','Proyectos']},
  },
};

export const TOUR_TOTAL_SECONDS = TOUR_STOPS.reduce((sum,s)=>sum+s.duration,0)/1000;
