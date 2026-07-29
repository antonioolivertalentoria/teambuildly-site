import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
export const metadata={title:'Actividades de Team Building para Empresas en México',description:'Catálogo completo de actividades de team building: outdoor, indoor, virtual, RSC, rally, escape room, cocina, mindfulness, olimpiadas y gamificación.',alternates:{canonical:'https://teambuildly.com/actividades/'},openGraph:{url:'https://teambuildly.com/actividades/'}};
export default function Actividades(){
const acts=[
{icon:'🌿',t:'Actividades Outdoor',d:'Olimpiadas, senderismo, kayak y supervivencia al aire libre para fortalecer vínculos y resiliencia.',h:'/actividades/outdoor/'},
{icon:'🏢',t:'Actividades Indoor',d:'Escape rooms, talleres creativos, LEGO® Serious Play® y dinámicas en oficina.',h:'/actividades/indoor/'},
{icon:'💻',t:'Team Building Virtual',d:'Dinámicas para equipos remotos: gamificación digital, escape rooms virtuales y retos online.',h:'/actividades/virtuales/'},
{icon:'🌱',t:'RSC y Sostenibilidad',d:'Voluntariado corporativo, reforestación y actividades de impacto social y ecológico.',h:'/actividades/rsc-sostenibilidad/'},
{icon:'🏁',t:'Rally de Integración',d:'Circuitos de retos con valores corporativos, trabajo en equipo y competencia sana.',h:'/actividades/rally-integracion/'},
{icon:'🔐',t:'Escape Room Corporativo',d:'Enigmas bajo presión para comunicación, pensamiento lateral y colaboración.',h:'/actividades/escape-room-corporativo/'},
{icon:'🍳',t:'Talleres de Cocina',d:'MasterChef corporativo: coordinación, creatividad y liderazgo gastronómico.',h:'/actividades/talleres-cocina/'},
{icon:'🧘',t:'Mindfulness Empresarial',d:'Meditación, yoga y bienestar para reducir estrés y mejorar enfoque.',h:'/actividades/mindfulness-empresarial/'},
{icon:'🏅',t:'Olimpiadas Empresariales',d:'Competencias deportivas adaptadas que promueven espíritu de equipo.',h:'/actividades/olimpiadas-empresariales/'},
{icon:'🎮',t:'Gamificación Empresarial',d:'Mecánicas de juego para impulsar productividad, engagement y aprendizaje.',h:'/actividades/gamificacion-empresarial/'},
];
const faqs=[
{q:'¿Qué tipo de actividad de team building es mejor para mi equipo?',a:'Depende de tus objetivos. Si necesitas mejorar comunicación, las actividades indoor como escape rooms son ideales. Para fortalecer confianza, las outdoor son superiores. Para equipos remotos, las virtuales. Usa nuestro diagnóstico de etapa de equipo para recibir recomendaciones personalizadas.'},
{q:'¿Cuántas personas pueden participar en una actividad de team building?',a:'Varía por actividad: las de cocina funcionan mejor con 10-25 personas, los rallies con 20-200, los escape rooms con 4-10 por sala. La mayoría se adapta dividiendo en subgrupos con un facilitador por grupo.'},
{q:'¿Cuánto dura una actividad de team building típica?',a:'Desde 1 hora para dinámicas breves hasta jornadas completas de 8 horas para retiros. Las sesiones más efectivas suelen durar entre 3 y 5 horas, combinando actividades con momentos de reflexión y debrief.'},
];
return(<>
<section className="hero"><span className="hero-badge">🎯 Catálogo Completo</span><h1>Actividades de Team Building para Empresas en México</h1><p>Explora nuestro catálogo de más de 50 actividades organizadas por categoría, con guías detalladas de implementación, costos estimados y recomendaciones según tu objetivo.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Actividades'}]}/></div>
<section className="section"><div className="container">
<h2>Todas las Categorías de Actividades</h2>
<p>Cada tipo de actividad ha sido documentada con fundamentos en psicología organizacional, guías paso a paso y ejemplos de implementación en empresas mexicanas. Selecciona la categoría que mejor se adapte a los objetivos de tu equipo.</p>
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>{a.t}</h3><p>{a.d}</p><span className="card-link">Ver guía completa →</span></div></Link>))}</div>
</div></section>
<section className="section section-alt"><div className="container content">
<h2>¿Cómo Elegir la Actividad Correcta?</h2>
<p>La selección de la actividad adecuada depende de múltiples factores que debes evaluar cuidadosamente antes de comprometerte con un formato específico. Considera estos criterios fundamentales:</p>
<h3>Según el Objetivo</h3>
<p>Si tu meta es mejorar la <a href="/objetivos/comunicacion-efectiva/">comunicación efectiva</a>, opta por escape rooms o talleres de cocina que requieran coordinación verbal. Para <a href="/objetivos/liderazgo-empresarial/">desarrollar liderazgo</a>, los rallies y actividades outdoor con roles rotativos son ideales. Para <a href="/objetivos/resolucion-conflictos/">resolver conflictos</a>, elige dinámicas que requieran negociación y empatía.</p>
<h3>Según el Presupuesto</h3>
<p>Las actividades virtuales son las más accesibles ($5,000-$15,000 MXN). Las indoor tienen un rango medio ($15,000-$50,000 MXN). Las outdoor y retiros son la inversión mayor ($50,000-$250,000+ MXN). Usa nuestra <a href="/herramientas/calculadora-presupuesto/">calculadora de presupuesto</a> para estimar costos precisos.</p>
<h3>Según la Etapa del Equipo</h3>
<p>Identifica en qué <a href="/psicologia-organizacional/">etapa de desarrollo</a> se encuentra tu equipo usando nuestro <a href="/herramientas/diagnostico-etapa-equipo/">diagnóstico gratuito</a> y selecciona actividades apropiadas para esa fase.</p>
</div></section>
<FAQSection faqs={faqs}/>
</>);}