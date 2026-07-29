import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
export const metadata={title:'Blog de Team Building y Clima Organizacional en México',description:'Artículos, guías técnicas y tendencias sobre gestión de talento, bienestar laboral y dinámicas de integración empresarial.',alternates:{canonical:'https://teambuildly.com/blog/'},openGraph:{url:'https://teambuildly.com/blog/'}};
export default function Page(){
const acts=[
{icon:'📈',t:'Beneficios del Team Building',d:'Analizamos a fondo el impacto positivo de las dinámicas.',h:'/blog/beneficios-team-building/'},
{icon:'📋',t:'Cómo Organizar un Evento Corporativo',d:'Nuestra guía paso a paso y checklist indispensable.',h:'/blog/como-organizar-evento-corporativo/'},
{icon:'⚖️',t:'Dinámicas de Resolución de Conflictos',d:'Ejercicios prácticos para que los líderes apliquen hoy mismo.',h:'/blog/dinamicas-resolucion-conflictos/'},
{icon:'💵',t:'Cómo Medir el ROI del Team Building',d:'Herramientas para convencer a Finanzas de tu presupuesto.',h:'/blog/roi-team-building/'},
{icon:'💻',t:'Team Building para Equipos Remotos',d:'Estrategias virtuales efectivas en entornos híbridos.',h:'/blog/team-building-equipos-remotos/'},
{icon:'⚠️',t:'Errores Comunes en el Team Building',d:'Lo que NUNCA debes hacer al planificar una dinámica.',h:'/blog/errores-comunes-team-building/'},
];
return(<>
<section className="hero"><span className="hero-badge">✍️ Biblioteca de RRHH</span><h1>Blog de Team Building y Cultura Organizacional</h1><p>Investigaciones, consejos prácticos y guías para profesionales de capital humano y líderes empresariales en México.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Blog'}]}/></div>
<section className="section"><div className="container">
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>{a.t}</h3><p>{a.d}</p><span className="card-link">Leer artículo completo →</span></div></Link>))}</div>
</div></section>
</>);}