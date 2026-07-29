import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
export const metadata={title:'Team Building por Sector e Industria en México',description:'Dinámicas diseñadas a la medida del perfil de tu sector: tecnología, manufactura e industria financiera.',alternates:{canonical:'https://teambuildly.com/industrias/'},openGraph:{url:'https://teambuildly.com/industrias/'}};
export default function Page(){
const acts=[
{icon:'💻',t:'Tecnología y Startups',d:'Equipos de desarrollo, agilidad y metodologías DevOps.',h:'/industrias/tecnologia/'},
{icon:'🏭',t:'Manufactura e Industria',d:'Personal de planta, operativos y supervisores de producción.',h:'/industrias/manufactura/'},
{icon:'🏦',t:'Sector Financiero y Banca',d:'Resultados, mitigación de riesgos y alta competitividad.',h:'/industrias/financiero/'},
];
return(<>
<section className="hero"><span className="hero-badge">🏭 Ecosistemas</span><h1>Team Building Especializado por Industria</h1><p>No es lo mismo integrar programadores remotos que personal de planta de producción. Adaptamos el lenguaje y los retos.</p></section>
<div className="container"><Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Industrias'}]}/></div>
<section className="section"><div className="container">
<div className="card-grid">{acts.map((a,i)=>(<Link href={a.h} key={i} style={{textDecoration:'none',color:'inherit'}}><div className="card"><div className="card-icon">{a.icon}</div><h3>Sector {a.t}</h3><p>{a.d}</p><span className="card-link">Ver soluciones específicas →</span></div></Link>))}</div>
</div></section>
</>);}