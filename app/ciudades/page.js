import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import FAQSection from '../components/FAQSection';
export const metadata={title:'Team Building en las Principales Ciudades de México',description:'Guías y sedes de team building por ciudad en México. CDMX, Monterrey, Guadalajara, Querétaro, Puebla, Mérida, Chihuahua y Cancún.',alternates:{canonical:'https://teambuildly.com/ciudades/'},openGraph:{url:'https://teambuildly.com/ciudades/'}};
export default function Page(){
const acts=[
{icon:'🏙️',t:'CDMX',d:'Amplia oferta de eventos corporativos en Santa Fe, Polanco y Reforma, o bosques aledaños.',h:'/ciudades/cdmx/'},
{icon:'🏭',t:'Monterrey',d:'Eventos industriales y ejecutivos enfocados en el liderazgo y la competitividad regia.',h:'/ciudades/monterrey/'},
{icon:'💡',t:'Guadalajara',d:'El hub tecnológico de México, enfocado en dinámicas de innovación y agilidad.',h:'/ciudades/guadalajara/'},
{icon:'🏖️',t:'Cancún',d:'Retiros ejecutivos corporativos de lujo, en playa y áreas naturales del Caribe.',h:'/ciudades/cancun/'},
{icon:'🏛️',t:'Puebla',d:'Riqueza histórica y dinámicas culturales, excelente conectividad del centro del país.',h:'/ciudades/puebla/'},
{icon:'🚀',t:'Querétaro',d:'Industria aeroespacial y automotriz, integrando equipos multiculturales y ejecutivos.',h:'/ciudades/queretaro/'},
{icon:'🏜️',t:'Chihuahua y Cd. Juárez',d:'Sedes en la sierra y dinámicas pensadas para plantas industriales que trabajan por turnos.',h:'/ciudades/chihuahua/'},
{icon:'🌴',t:'Mérida',d:'La ciudad más segura, excelente para dinámicas tranquilas, de cultura y bienestar.',h:'/ciudades/merida/'},
];
return(<>
<section className="hero"><span className="hero-badge">📍 Sedes Nacionales</span><h1>Team Building por Ciudad en México</h1><p>Descubre las mejores ubicaciones, venues e ideas de integración adaptadas a la cultura empresarial de cada región de México.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Ciudades'}]}/></div>
<section className="section"><div className="container">
<h2>Cobertura a Nivel Nacional</h2>
<p>Cada región en México tiene sus propias necesidades y dinámicas empresariales. A continuación, explora las guías específicas para cada ciudad con información detallada de venues locales y dinámicas recomendadas.</p>
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>Team Building en {a.t}</h3><p>{a.d}</p><span className="card-link">Ver guía de ciudad →</span></div></Link>))}</div>
</div></section>
<FAQSection faqs={[{q:'¿Tienen cobertura en ciudades que no figuran aquí?',a:'Sí, contamos con logística móvil que nos permite operar actividades en cualquier estado de la República Mexicana con viáticos adaptados.'}]}/>
</>);}