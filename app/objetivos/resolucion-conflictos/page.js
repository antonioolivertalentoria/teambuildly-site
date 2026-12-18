import ApoyoProfesional from '../../components/ApoyoProfesional';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Resolución de Conflictos Laborales: Guía Metodológica y Dinámicas',
  description: 'Cómo canalizar la tensión en la etapa Storming del equipo. Intervenciones de mediación para recuperar el clima laboral en la oficina.',
  alternates: { canonical: 'https://teambuildly.com/objetivos/resolucion-conflictos/' },
  openGraph: { url: 'https://teambuildly.com/objetivos/resolucion-conflictos/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">⚖️ Objetivos</span>
        <h1>Mediación y Resolución de Conflictos Laborales Estructurales</h1>
        <p>Transformar el conflicto interpersonal destructivo en un conflicto cognitivo que detone ideas creativas.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Objetivos',href:'/objetivos/'},{label:'Mediación y Resolución de Conflictos Laborales Estructurales'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>El Conflicto como Catalizador del Crecimiento Colectivo</h2>
  <p>En psicología grupal, el conflicto no se percibe necesariamente como algo negativo. El sociólogo de grupos Bruce Tuckman señala que la etapa de Conflicto (Storming) es un paso evolutivo ineludible. Los equipos que no experimentan nunca un desacuerdo suelen padecer del "Pensamiento de Grupo" (Groupthink), donde las personas reprimen sus ideas por miedo a romper la armonía superficial, llevando a decisiones empresariales mediocres. El objetivo no es erradicar el disenso, sino entrenar al equipo para debatir ideas con pasión sin atacar la dignidad personal del oponente.</p>

  <h2>El Modelo Thomas-Kilmann de Estilos de Conflicto</h2>
  <p>Este marco propone que respondemos ante un conflicto según dos dimensiones: Asertividad (satisfacer intereses propios) y Cooperatividad (satisfacer intereses ajenos). Esto da lugar a 5 comportamientos tácticos:</p>
  <ol>
    <li><strong>Competir:</strong> Ganar a expensas del otro.</li>
    <li><strong>Colaborar:</strong> Buscar soluciones donde ambos ganen (solución integradora).</li>
    <li><strong>Comprometerse:</strong> Un acuerdo medio donde ambos ceden algo.</li>
    <li><strong>Evitar:</strong> Ignorar o posponer la tensión.</li>
    <li><strong>Complacer:</strong> Ceder para calmar el ambiente.</li>
  </ol>
  <p>Las dinámicas de simulación buscan mover a los involucrados desde la confrontación (Competir) o el silencio (Evitar) hacia la Colaboración Constructiva.</p>
        </div>
      </section>
      {faqs.length > 0 && <FAQSection faqs={faqs} />}
<ApoyoProfesional href="https://talentoria.com/capacitacion-personal/" ancla="programas de capacitación para líderes" texto="Cuando el reto de fondo es de liderazgo y no de integración, conviene complementar la actividad con" cierre="que diseña Talentoría a la medida de cada empresa." />
      <section className="section">
        <div className="container">
          <RelatedLinks title="Enlaces Estratégicos" links={[{"href":"/blog/dinamicas-resolucion-conflictos/","label":"Artículo Completo Dinámicas","icon":"📖"}]} />
        </div>
      </section>
    </>
  );
}