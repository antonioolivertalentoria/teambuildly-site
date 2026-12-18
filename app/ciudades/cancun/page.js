import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Team Building y Retiros Corporativos en Cancún y Riviera Maya',
  description: 'La hotelería de clase mundial y ecosistemas del sureste mexicano para la integración ejecutiva de alto nivel.',
  alternates: { canonical: 'https://teambuildly.com/ciudades/cancun/' },
  openGraph: { url: 'https://teambuildly.com/ciudades/cancun/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">🏖️ Ciudades</span>
        <h1>Team Building en Cancún y Riviera Maya: Retiros y Convenciones</h1>
        <p>Retiros de alta gama y alineamiento estratégico en el Caribe Mexicano.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Ciudades',href:'/ciudades/'},{label:'Team Building en Cancún y Riviera Maya: Retiros y Convenciones'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>La Capital del Turismo de Reuniones Global</h2>
  <p>El corredor Cancún - Riviera Maya y Cozumel es reconocido como uno de los polos logísticos más eficientes a nivel mundial para Convenciones Corporativas Anuales (MICE). La combinación de una conectividad aérea internacional inigualable, infraestructura hotelera de 5 diamantes y ecosistemas marinos espectaculares lo convierten en el destino preferente para el alineamiento y premiación del liderazgo ejecutivo superior.</p>

  <h2>Tipos de Experiencias Organizacionales</h2>
  <h3>Desafíos de Regata y Navegación</h3>
  <p>Aprovechando las condiciones del Mar Caribe, equipos de directivos aprenden a operar veleros deportivos de carreras guiados por capitanes experimentados. En un velero la jerarquía de oficina es irrelevante: lo que define la navegación exitosa es el equilibrio, la sincronización de jalar la escota y el acatamiento inmediato de los mensajes de timonel, sirviendo como metáfora directa de una crisis de mercado.</p>
  <h3>Sustentabilidad en Cenotes y Selva</h3>
  <p>Ríos subterráneos y reservas de selva maya proveen entornos inmersivos de bajo impacto ambiental ideales para dinámicas de bienestar integral, ecología profunda y voluntariados en comunidades indígenas locales.</p>
        </div>
      </section>
      {faqs.length > 0 && <FAQSection faqs={faqs} />}
      <section className="section">
        <div className="container">
          <RelatedLinks title="Enlaces Estratégicos" links={[{"href":"/tendencias-2025/","label":"Nuevas Tendencias","icon":"🔮"}]} />
        </div>
      </section>
    </>
  );
}