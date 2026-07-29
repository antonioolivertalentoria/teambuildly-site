import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
export const metadata={title:'Herramientas y Recursos Gratuitos de Team Building',description:'Calculadoras de costos, cuestionarios de clima organizacional, test de roles Belbin y diagnósticos de equipos según Tuckman.',alternates:{canonical:'https://teambuildly.com/herramientas/'},openGraph:{url:'https://teambuildly.com/herramientas/'}};
export default function Page(){
const acts=[
{icon:'🧮',t:'Calculadora de Presupuesto',d:'Calcula los costos estimados de alimentación, sede y facilitación para tu evento.',h:'/herramientas/calculadora-presupuesto/'},
{icon:'📊',t:'Test de Clima Laboral',d:'Evalúa el grado de cohesión, comunicación y estrés de tu equipo.',h:'/herramientas/test-clima-laboral/'},
{icon:'🎭',t:'Evaluador de Roles Belbin',d:'Analiza la composición de roles en tu grupo de trabajo.',h:'/herramientas/evaluador-roles-belbin/'},
{icon:'📈',t:'Diagnóstico de Etapa de Equipo',d:'Descubre en cuál de las 5 etapas de Tuckman se sitúan.',h:'/herramientas/diagnostico-etapa-equipo/'},
];
return(<>
<section className="hero"><span className="hero-badge">🛠️ Recursos de Autoservicio</span><h1>Herramientas de Diagnóstico y Planificación</h1><p>Simplificamos tu rol en RRHH con herramientas web interactivas, instantáneas y 100% alineadas con la psicología organizacional.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Herramientas'}]}/></div>
<section className="section"><div className="container">
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>{a.t}</h3><p>{a.d}</p><span className="card-link">Abrir herramienta →</span></div></Link>))}</div>
</div></section>
</>);}