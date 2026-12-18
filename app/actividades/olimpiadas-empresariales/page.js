import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Olimpiadas Empresariales: Inclusión, Competencia Sana y Sentido de Pertenencia',
  description: 'Cómo planificar competencias recreativas inclusivas para grandes volúmenes de personal. Reglas de juego y diseño inclusivo.',
  alternates: { canonical: 'https://teambuildly.com/actividades/olimpiadas-empresariales/' },
  openGraph: { url: 'https://teambuildly.com/actividades/olimpiadas-empresariales/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">🏅 Actividades</span>
        <h1>Olimpiadas Empresariales: Deporte Adaptado e Identidad Grupal</h1>
        <p>Aprovechar los principios deportivos de cohesión, superación y sinergia para alinear equipos masivos.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Actividades',href:'/actividades/'},{label:'Olimpiadas Empresariales: Deporte Adaptado e Identidad Grupal'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>El Deporte Adaptado como Mecanismo de Cohesión Masiva</h2>
  <p>El formato de Olimpiadas Empresariales es ideal para organizaciones con plantillas numerosas que necesitan integrar horizontal y verticalmente a cientos de empleados en un solo día. Sin embargo, el enfoque profesional difiere radicalmente de una liga deportiva amateur convencional: mientras que el deporte tradicional tiende a excluir a los menos dotados físicamente, el **deporte recreativo modificado** se diseña de tal forma que la fuerza o agilidad física no sea la variable crítica que defina al ganador.</p>
  <p>Mediante el diseño de juegos lúdicos y pruebas de destreza mixtas (física-cognitiva), se asegura la inclusión absoluta de todas las edades, géneros y condiciones físicas, promoviendo la equidad y reforzando la identidad corporativa transversal.</p>

  <h2>Estructura del Diseño de Retos Inclusivos</h2>
  <p>Para asegurar que toda la plantilla participe activamente, las disciplinas deben seguir ciertas reglas de diseño:</p>
  <ul>
    <li><strong>Puntuación Integradora:</strong> Los equipos deben sumar puntos en múltiples categorías paralelas (ej. pruebas físicas de bajo impacto, retos de habilidad y trivias de conocimientos corporativos).</li>
    <li><strong>Roles No Competitivos:</strong> Aquellos que por recomendación médica no deban participar físicamente, asumen roles indispensables como árbitros de estación, fotógrafos de equipo o estrategas de pizarra.</li>
    <li><strong>Equipos Aleatorios Controlados:</strong> Mezclar a los participantes de tal manera que cada equipo olímpico cuente con representantes de finanzas, ventas, operativos y directores.</li>
  </ul>

  <h2>Consideraciones Legales y de Seguridad</h2>
  <p>Cualquier dinámica presencial masiva al aire libre exige un protocolo logístico rigorista:</p>
  <ul>
    <li>Contar con una ambulancia básica y paramédico certificado en sitio.</li>
    <li>Aplicar un cuestionario médico de pre-registro para detectar restricciones de salud graves.</li>
    <li>Garantizar hidratación abundante en puntos estratégicos y áreas de sombra o descanso techadas.</li>
  </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <section className="section">
        <div className="container">
          <RelatedLinks title="Otros Recursos Relacionados" links={[{"href":"/actividades/outdoor/","label":"Catálogo Outdoor","icon":"🌿"}]} />
        </div>
      </section>
    </>
  );
}