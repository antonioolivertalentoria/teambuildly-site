import ApoyoProfesional from '../../components/ApoyoProfesional';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Dinámicas Prácticas para Resolver Conflictos en el Trabajo | Guía',
  description: 'Instrucciones detalladas paso a paso para implementar técnicas de resolución de fricciones dentro de tu propia oficina o sala de juntas.',
  alternates: { canonical: 'https://teambuildly.com/blog/dinamicas-resolucion-conflictos/' },
  openGraph: { url: 'https://teambuildly.com/blog/dinamicas-resolucion-conflictos/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">⚖️ Biblioteca de RRHH</span>
        <h1>Dinámicas Científicas para la Mediación y Resolución de Conflictos</h1>
        <p>Ejercicios prácticos que los líderes pueden instrumentar de forma autónoma e inmediata.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Blog',href:'/blog/'},{label:'Dinámicas Científicas para la Mediación y Resolución de Conflictos'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>Intervención de Crisis: ¿Cuándo Aplicar una Dinámica?</h2>
  <p>El líder debe intervenir proactivamente cuando detecta actitudes pasivo-agresivas, silencios prolongados en reuniones o triangulación de comentarios negativos ("chismes").</p>

  <h2>Técnica Explicada: La Dinámica de los Seis Sombreros de Bono</h2>
  <p>Ante un problema polarizante, obligue a todo el equipo a "ponerse el mismo sombrero" al mismo tiempo para debatir, impidiendo que choquen personalidades:</p>
  <ul>
    <li><strong>Sombrero Blanco:</strong> Solo se analizan datos y cifras objetivas (sin opiniones).</li>
    <li><strong>Sombrero Rojo:</strong> Expresar emociones, miedos o corazonadas libremente sin justificar.</li>
    <li><strong>Sombrero Negro:</strong> Juicio negativo crítico (¿qué puede salir mal?, análisis de riesgos).</li>
    <li><strong>Sombrero Amarillo:</strong> Juicio positivo constructivo (beneficios potenciales).</li>
    <li><strong>Sombrero Verde:</strong> Pensamiento creativo e ideas fuera de la caja sin juzgarlas.</li>
    <li><strong>Sombrero Azul:</strong> Control del proceso y conclusiones finales.</li>
  </ul>
  <p>Esta técnica neutraliza al "eterno crítico" forzándolo a ser creativo (verde) y al "eterno soñador" forzándolo a ver riesgos (negro), promoviendo empatía mental profunda.</p>
        </div>
      </section>
      {faqs.length > 0 && <FAQSection faqs={faqs} />}
<ApoyoProfesional href="https://talentoria.com/capacitacion-personal/" ancla="programas de capacitación para líderes" texto="Cuando el reto de fondo es de liderazgo y no de integración, conviene complementar la actividad con" cierre="que diseña Talentoría a la medida de cada empresa." />
      <section className="section">
        <div className="container">
          <RelatedLinks title="Explora Más Artículos Científicos" links={[{"href":"/objetivos/resolucion-conflictos/","label":"Silo de Conflictos","icon":"⚖️"}]} />
        </div>
      </section>
    </>
  );
}