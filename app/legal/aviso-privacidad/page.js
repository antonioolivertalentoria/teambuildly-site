import Breadcrumbs from '../../components/Breadcrumbs';

export const metadata = {
  title: 'Aviso de Privacidad — TeamBuildly',
  description: 'Aviso de privacidad para el sitio web teambuildly.com en cumplimiento de las leyes de protección de datos mexicanas.',
  alternates: { canonical: 'https://teambuildly.com/legal/aviso-privacidad/' },
  openGraph: { url: 'https://teambuildly.com/legal/aviso-privacidad/' }
};

export default function Page() {
  return (
    <>
      <section className="hero">
        <h1>Aviso de Privacidad</h1>
        <p>Transparencia y compromiso con tus datos.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Aviso de Privacidad'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>Identidad y Domicilio del Responsable</h2>
          <p>TeamBuildly, en lo sucesivo responsable del tratamiento de sus datos personales, con domicilio en México, pone a su disposición el presente Aviso de Privacidad.</p>
          <h2>Finalidades de Tratamiento</h2>
          <p>Sus datos serán utilizados con las finalidades de proveer los servicios de herramientas interactivas (test y calculadora) cuyos resultados se despliegan únicamente en pantalla de forma temporal.</p>
          <h2>Derechos ARCO</h2>
          <p>Usted goza del derecho al Acceso, Rectificación, Cancelación y Oposición (ARCO) sobre el tratamiento de su información personal.</p>
        </div>
      </section>
    </>
  );
}