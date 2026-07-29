import Link from 'next/link';
import Breadcrumbs from './components/Breadcrumbs';
import FAQSection from './components/FAQSection';
import RelatedLinks from './components/RelatedLinks';

export const metadata = {
  title: 'Team Building en México — Guía Completa de Actividades e Integración Laboral',
  description: 'Descubre las mejores actividades de team building para empresas en México. Herramientas gratuitas, dinámicas de integración, guías por ciudad y recursos para RRHH.',
  alternates: { canonical: 'https://teambuildly.com/' },
  openGraph: { url: 'https://teambuildly.com/' },
};

export default function Home() {
  const faqs = [
    { q: '¿Qué es el team building y para qué sirve en una empresa mexicana?', a: 'El team building es un conjunto de actividades y dinámicas diseñadas para fortalecer la cohesión, comunicación y colaboración dentro de equipos de trabajo. En México, se utiliza como herramienta estratégica de recursos humanos para mejorar el clima laboral, reducir la rotación de personal y aumentar la productividad, alineándose con las disposiciones de bienestar laboral de la NOM-035.' },
    { q: '¿Cuánto cuesta organizar un evento de team building en México?', a: 'El costo varía según el tipo de actividad, número de participantes y ubicación. Una dinámica indoor para 20-30 personas puede costar desde $15,000 MXN, mientras que un retiro corporativo de un día completo con actividades outdoor para 50+ personas puede oscilar entre $80,000 y $250,000 MXN. Utiliza nuestra calculadora de presupuesto gratuita para obtener una estimación personalizada.' },
    { q: '¿Cuáles son las mejores ciudades para hacer team building en México?', a: 'Las ciudades más populares son la Ciudad de México (CDMX) por su infraestructura y oferta de venues, Monterrey por su concentración de corporativos industriales, Guadalajara como hub tecnológico, y Cancún para retiros ejecutivos. Puebla, Querétaro y Mérida también ofrecen excelentes opciones con costos más accesibles.' },
    { q: '¿Con cuánta anticipación debo planear un evento de team building?', a: 'Se recomienda planificar con al menos 4-6 semanas de anticipación para eventos de un día, y 2-3 meses para retiros corporativos de varios días. Esto permite tiempo suficiente para el diagnóstico de necesidades, selección de actividades, logística y coordinación con proveedores.' },
    { q: '¿El team building realmente funciona para mejorar la productividad?', a: 'Sí, estudios en psicología organizacional demuestran que las intervenciones de team building bien diseñadas pueden mejorar la comunicación en un 25%, reducir conflictos interpersonales hasta en un 40% y aumentar la satisfacción laboral. La clave está en que las actividades sean estratégicas y estén alineadas con los objetivos de la organización, no solo recreativas.' },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <span className="hero-badge">📍 La Guía #1 de Team Building en México</span>
        <h1>Team Building Corporativo en México: Transforma tu Equipo de Trabajo</h1>
        <p>Recursos, actividades, herramientas gratuitas y guías especializadas para diseñar experiencias de integración que generen resultados reales en tu organización.</p>
        <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
          <Link href="/actividades/" className="btn btn-primary">Explorar Actividades</Link>
          <Link href="/herramientas/" className="btn btn-secondary">Herramientas Gratuitas</Link>
        </div>
      </section>

      {/* STATS */}
      <section className="section">
        <div className="container">
          <div className="stats-row">
            <div className="stat"><div className="stat-number">50+</div><div className="stat-label">Actividades documentadas</div></div>
            <div className="stat"><div className="stat-number">7</div><div className="stat-label">Ciudades principales</div></div>
            <div className="stat"><div className="stat-number">4</div><div className="stat-label">Herramientas gratuitas</div></div>
            <div className="stat"><div className="stat-number">100%</div><div className="stat-label">Enfocado en México</div></div>
          </div>
        </div>
      </section>

      {/* ¿POR QUÉ TEAM BUILDING? */}
      <section className="section section-alt">
        <div className="container">
          <h2>¿Por Qué el Team Building es Esencial para las Empresas en México?</h2>
          <p>En el panorama empresarial mexicano actual, donde la rotación de personal promedio supera el 16.75% anual según datos del IMSS, las organizaciones necesitan estrategias efectivas para retener talento y construir equipos cohesionados. El team building ha dejado de ser un simple día de esparcimiento para convertirse en una herramienta estratégica de desarrollo organizacional.</p>
          <p>Las empresas mexicanas que implementan programas de integración laboral bien estructurados reportan mejoras significativas en comunicación interdepartamental, resolución de conflictos y sentido de pertenencia. Según la Ley Federal del Trabajo y las disposiciones de la NOM-035-STPS, promover un entorno organizacional favorable es una obligación patronal, y el team building es una de las intervenciones más efectivas para lograrlo.</p>
          <p>Sin embargo, no todas las actividades de integración son iguales. La diferencia entre un evento que genera resultados duraderos y uno que se olvida en una semana radica en el diseño estratégico, el diagnóstico previo del equipo y la selección de dinámicas alineadas con los objetivos organizacionales. Es por ello que cada vez más organizaciones recurren a <a href="https://talentoria.com/teambuilding/" target="_blank" rel="noopener">consultoras especializadas en team building estratégico</a> que fundamentan sus intervenciones en psicología organizacional y diagnósticos de equipo basados en evidencia.</p>
        </div>
      </section>

      {/* ACTIVIDADES */}
      <section className="section">
        <div className="container">
          <h2>Tipos de Actividades de Team Building</h2>
          <p>Explora nuestro catálogo completo de actividades organizadas por categoría, cada una con guías detalladas de implementación.</p>
          <div className="card-grid">
            {[
              { icon: '🌿', title: 'Actividades Outdoor', desc: 'Olimpiadas, senderismo, kayak y aventuras al aire libre para fortalecer vínculos.', href: '/actividades/outdoor/' },
              { icon: '🏢', title: 'Actividades Indoor', desc: 'Escape rooms, talleres creativos y dinámicas de integración en oficina.', href: '/actividades/indoor/' },
              { icon: '💻', title: 'Team Building Virtual', desc: 'Dinámicas para equipos remotos y distribuidos con gamificación digital.', href: '/actividades/virtuales/' },
              { icon: '🌱', title: 'RSC y Sostenibilidad', desc: 'Voluntariado corporativo y actividades de impacto social y ecológico.', href: '/actividades/rsc-sostenibilidad/' },
              { icon: '🏁', title: 'Rally de Integración', desc: 'Circuitos de retos secuenciales con valores corporativos y trabajo en equipo.', href: '/actividades/rally-integracion/' },
              { icon: '🔐', title: 'Escape Room Corporativo', desc: 'Resolución de enigmas bajo presión para mejorar comunicación y pensamiento lateral.', href: '/actividades/escape-room-corporativo/' },
              { icon: '🍳', title: 'Talleres de Cocina', desc: 'MasterChef corporativo: coordinación, creatividad y liderazgo en la cocina.', href: '/actividades/talleres-cocina/' },
              { icon: '🧘', title: 'Mindfulness Empresarial', desc: 'Meditación, yoga y bienestar para reducir estrés y mejorar enfoque.', href: '/actividades/mindfulness-empresarial/' },
              { icon: '🏅', title: 'Olimpiadas Empresariales', desc: 'Competencias deportivas adaptadas que promueven el espíritu de equipo.', href: '/actividades/olimpiadas-empresariales/' },
              { icon: '🎮', title: 'Gamificación Empresarial', desc: 'Juegos y mecánicas lúdicas para impulsar productividad y engagement.', href: '/actividades/gamificacion-empresarial/' },
            ].map((item, i) => (
              <Link href={item.href} key={i} style={{textDecoration:'none',color:'inherit'}}>
                <div className="card">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="card-link">Ver guía completa →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CIUDADES */}
      <section className="section section-alt">
        <div className="container">
          <h2>Team Building por Ciudad en México</h2>
          <p>Guías especializadas con venues, proveedores y actividades adaptadas a cada región del país.</p>
          <div className="card-grid">
            {[
              { icon: '🏙️', title: 'CDMX', desc: 'La mayor oferta de venues y actividades del país.', href: '/ciudades/cdmx/' },
              { icon: '🏭', title: 'Monterrey', desc: 'Hub industrial con enfoque corporativo y empresarial.', href: '/ciudades/monterrey/' },
              { icon: '💡', title: 'Guadalajara', desc: 'Capital tech del Bajío con cultura de innovación.', href: '/ciudades/guadalajara/' },
              { icon: '🏖️', title: 'Cancún', desc: 'Retiros ejecutivos con playa y experiencias premium.', href: '/ciudades/cancun/' },
              { icon: '🏛️', title: 'Puebla', desc: 'Cultura, gastronomía y costos accesibles.', href: '/ciudades/puebla/' },
              { icon: '🚀', title: 'Querétaro', desc: 'Crecimiento aeroespacial e industrial acelerado.', href: '/ciudades/queretaro/' },
              { icon: '🌴', title: 'Mérida', desc: 'Destino emergente con identidad cultural única.', href: '/ciudades/merida/' },
            ].map((item, i) => (
              <Link href={item.href} key={i} style={{textDecoration:'none',color:'inherit'}}>
                <div className="card">
                  <div className="card-icon">{item.icon}</div>
                  <h3>Team Building en {item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="card-link">Ver guía →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="section">
        <div className="container">
          <h2>Herramientas Gratuitas de Team Building</h2>
          <p>Utiliza nuestras herramientas interactivas para planificar, diagnosticar y optimizar tus eventos de integración.</p>
          <div className="card-grid">
            {[
              { icon: '🧮', title: 'Calculadora de Presupuesto', desc: 'Estima el costo de tu evento corporativo con variables personalizadas en MXN.', href: '/herramientas/calculadora-presupuesto/' },
              { icon: '📊', title: 'Test de Clima Laboral', desc: 'Evalúa el estado de tu equipo antes de elegir la actividad de integración correcta.', href: '/herramientas/test-clima-laboral/' },
              { icon: '🎭', title: 'Evaluador de Roles Belbin', desc: 'Identifica el equilibrio de roles en tu equipo según la metodología de Belbin.', href: '/herramientas/evaluador-roles-belbin/' },
              { icon: '📈', title: 'Diagnóstico de Etapa de Equipo', desc: 'Descubre en qué fase de Tuckman está tu equipo y qué intervención necesita.', href: '/herramientas/diagnostico-etapa-equipo/' },
            ].map((item, i) => (
              <Link href={item.href} key={i} style={{textDecoration:'none',color:'inherit'}}>
                <div className="card">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="card-link">Usar herramienta →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="section section-alt">
        <div className="container">
          <h2>Team Building según tu Objetivo</h2>
          <p>Encuentra las dinámicas ideales según lo que tu equipo necesita resolver.</p>
          <div className="card-grid">
            {[
              { icon: '💬', title: 'Comunicación Efectiva', href: '/objetivos/comunicacion-efectiva/' },
              { icon: '👑', title: 'Liderazgo Empresarial', href: '/objetivos/liderazgo-empresarial/' },
              { icon: '⚖️', title: 'Resolución de Conflictos', href: '/objetivos/resolucion-conflictos/' },
              { icon: '🤝', title: 'Integración de Equipos Nuevos', href: '/objetivos/integracion-equipos-nuevos/' },
              { icon: '📉', title: 'Reducir Rotación de Personal', href: '/objetivos/reducir-rotacion-personal/' },
            ].map((item, i) => (
              <Link href={item.href} key={i} style={{textDecoration:'none',color:'inherit'}}>
                <div className="card">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <span className="card-link">Ver dinámicas recomendadas →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection faqs={faqs} />

      {/* RELATED */}
      <section className="section">
        <div className="container">
          <RelatedLinks title="Explora Más Recursos" links={[
            { href: '/guia-completa/', label: 'Guía Completa de Team Building', icon: '📖' },
            { href: '/psicologia-organizacional/', label: 'Psicología del Team Building', icon: '🧠' },
            { href: '/tendencias-2025/', label: 'Tendencias 2025', icon: '🔮' },
            { href: '/industrias/', label: 'Team Building por Industria', icon: '🏭' },
            { href: '/blog/', label: 'Blog y Artículos', icon: '✍️' },
          ]} />
        </div>
      </section>
    </>
  );
}
