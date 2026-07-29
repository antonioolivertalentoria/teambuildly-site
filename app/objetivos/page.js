import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
export const metadata={title:'Objetivos del Team Building: Resuelve Retos de Equipo',description:'Define qué problema quieres resolver: comunicación, rotación, resolución de conflictos, liderazgo o integración de nuevos talentos.',alternates:{canonical:'https://teambuildly.com/objetivos/'},openGraph:{url:'https://teambuildly.com/objetivos/'}};
export default function Page(){
const acts=[
{icon:'💬',t:'Comunicación Efectiva',d:'Rompe las barreras de comunicación e incrementa el flujo de información.',h:'/objetivos/comunicacion-efectiva/'},
{icon:'👑',t:'Liderazgo Empresarial',d:'Desarrolla líderes capaces de guiar, motivar e inspirar a sus equipos.',h:'/objetivos/liderazgo-empresarial/'},
{icon:'⚖️',t:'Resolución de Conflictos',d:'Transforma las tensiones en oportunidades de crecimiento colaborativo.',h:'/objetivos/resolucion-conflictos/'},
{icon:'🤝',t:'Integración de Equipos Nuevos',d:'Acelera la confianza en equipos recién conformados u Onboardings.',h:'/objetivos/integracion-equipos-nuevos/'},
{icon:'📉',t:'Reducir Rotación de Personal',d:'Fomenta el sentido de pertenencia y la lealtad organizacional.',h:'/objetivos/reducir-rotacion-personal/'},
];
return(<>
<section className="hero"><span className="hero-badge">🎯 Objetivos SMART</span><h1>Team Building según el Objetivo de tu Empresa</h1><p>Un evento sin un para qué, es solo entretenimiento. Selecciona la competencia estratégica que necesitas fortalecer.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Objetivos'}]}/></div>
<section className="section"><div className="container">
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>{a.t}</h3><p>{a.d}</p><span className="card-link">Ver estrategias →</span></div></Link>))}</div>
</div></section>
</>);}