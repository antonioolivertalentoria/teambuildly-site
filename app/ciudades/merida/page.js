import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Team Building en Mérida, Yucatán: Clima, Seguridad y Sedes',
  description: 'Haciendas henequeneras y reservas costeras de Yucatán para la cohesión enfocada en el descanso y bienestar laboral.',
  alternates: { canonical: 'https://teambuildly.com/ciudades/merida/' },
  openGraph: { url: 'https://teambuildly.com/ciudades/merida/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">🌴 Ciudades</span>
        <h1>Team Building en Mérida: El Hub de Paz y Bienestar del Sureste</h1>
        <p>Calidad de vida y entornos libres de estrés para regenerar el capital psicológico de tu equipo.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Ciudades',href:'/ciudades/'},{label:'Team Building en Mérida: El Hub de Paz y Bienestar del Sureste'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>Mérida: Un Oasis de Seguridad y Tranquilidad</h2>
  <p>La ciudad de Mérida y en general el estado de Yucatán destacan recurrentemente en métricas nacionales de seguridad ciudadana, calidad de vida y ritmo desacelerado de operaciones. En un mundo corporativo caracterizado por la velocidad estresante del centro y norte de México, Mérida se ha posicionado estratégicamente como el "destino regenerador" por excelencia. Los directivos viajan aquí cuando el objetivo no es presionar el desempeño, sino atenuar el agotamiento mental acumulado.</p>

  <h2>Sedes Henequeneras Históricas</h2>
  <p>Las antiguas haciendas productoras de henequén (el "oro verde"), hoy reconvertidas en espectaculares recintos de eventos de lujo rodeados de selva baja y fauna local, ofrecen aislamiento absoluto de distractores tecnológicos ordinarios. Son perfectas para actividades holísticas:</p>
  <ul>
    <li><strong>Retiros de Mindfulness y Yoga Empresarial:</strong> Actividades enfocadas en el autocuidado psicofísico del directivo.</li>
    <li><strong>Dinámicas Culturales y Sustentabilidad Maya:</strong> Talleres interactivos coordinados con artesanos o cooperativas locales que fomentan la empatía transcultural y la empatía social.</li>
  </ul>
        </div>
      </section>
      {faqs.length > 0 && <FAQSection faqs={faqs} />}
      <section className="section">
        <div className="container">
          <RelatedLinks title="Enlaces Estratégicos" links={[{"href":"/actividades/mindfulness-empresarial/","label":"Ver Dinámicas de Bienestar","icon":"🧘"}]} />
        </div>
      </section>
    </>
  );
}