import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Cómo Organizar un Evento de Integración y Team Building: Manual RRHH',
  description: 'Cronogramas, checklists de logística, detección de necesidades y selección de proveedores para un evento sin fricciones.',
  alternates: { canonical: 'https://teambuildly.com/blog/como-organizar-evento-corporativo/' },
  openGraph: { url: 'https://teambuildly.com/blog/como-organizar-evento-corporativo/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">📋 Biblioteca de RRHH</span>
        <h1>Manual Metodológico: Cómo Organizar un Evento Corporativo de Integración</h1>
        <p>Un enfoque basado en la gestión de proyectos aplicado a la planificación de eventos corporativos.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Blog',href:'/blog/'},{label:'Manual Metodológico: Cómo Organizar un Evento Corporativo de Integración'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>El Enfoque Ágil de la Gestión de Eventos</h2>
  <p>Organizar una sesión de team building exige tratarse como un proyecto corporativo formal, con un Project Manager (usualmente de Recursos Humanos), un cronograma de hitos y un presupuesto asignado.</p>

  <h2>Cronograma Sugerido de Tiempos (Planificación de 6 semanas)</h2>
  <h3>Semana 6: Diagnóstico Inicial</h3>
  <p>Realizar encuestas (como nuestro Test de Clima Laboral) para identificar qué duele en la empresa. Definir si la intervención requiere un enfoque en Comunicación, Conflictos o Liderazgo.</p>
  
  <h3>Semana 4: Cotización y Viabilidad Financiera</h3>
  <p>Consultar presupuestos integrales de proveedores acreditados. No cotizar rubros por separado sin considerar la logística: transporte, alimentación, seguros de protección civil para outdoor y honorarios de facilitadores certificados.</p>

  <h3>Semana 2: Comunicación Interna</h3>
  <p>Establecer la expectativa (sin arruinar sorpresas). Indicar vestimenta recomendada, horarios estrictos de salida y verificar que los jefes de área hayan bloqueado la carga operativa del día del evento para que nadie atienda computadoras en las dinámicas.</p>
        </div>
      </section>
      {faqs.length > 0 && <FAQSection faqs={faqs} />}
      <section className="section">
        <div className="container">
          <RelatedLinks title="Explora Más Artículos Científicos" links={[{"href":"/herramientas/calculadora-presupuesto/","label":"Calculadora Presupuesto","icon":"🧮"}]} />
        </div>
      </section>
    </>
  );
}