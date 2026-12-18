import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';
import RelatedLinks from '../../components/RelatedLinks';

export const metadata = {
  title: 'Team Building con Propósito Social (RSC) y Ambiental en México',
  description: 'Análisis de las actividades de voluntariado y sostenibilidad como catalizador del orgullo de pertenencia en las corporaciones mexicanas.',
  alternates: { canonical: 'https://teambuildly.com/actividades/rsc-sostenibilidad/' },
  openGraph: { url: 'https://teambuildly.com/actividades/rsc-sostenibilidad/' }
};

export default function Page() {
  const faqs = [];
  return (
    <>
      <section className="hero">
        <span className="hero-badge">🌱 Actividades</span>
        <h1>Team Building con Responsabilidad Social y Sostenibilidad</h1>
        <p>Vincular los valores organizacionales con causas sociales y ecológicas reales.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Actividades',href:'/actividades/'},{label:'Team Building con Responsabilidad Social y Sostenibilidad'}]} />
      </div>
      <section className="section">
        <div className="container content">
          <h2>El Impacto Pedagógico del Altruismo Organizacional</h2>
  <p>El Team Building enfocado en la Responsabilidad Social Corporativa (RSC) y la sustentabilidad ambiental va un paso más allá del fortalecimiento de la comunicación. Activa lo que la psicología organizacional denomina la **identificación social organizativa**. Cuando los empleados experimentan de forma presencial y vivencial que la empresa para la cual trabajan dedica recursos genuinos a mejorar su entorno local, su nivel de compromiso normativo (la lealtad ética a la empresa) se dispara.</p>
  <p>En México, este enfoque ha crecido exponencialmente impulsado por los criterios ESG (Environmental, Social and Governance) demandados por inversionistas globales. Ya no basta con donativos económicos; las organizaciones buscan involucrar el capital humano en el proceso para robustecer la cultura del propósito.</p>

  <h2>Tipos de Intervención de Impacto Positivo</h2>
  <h3>Reforestación en Áreas Protegidas</h3>
  <p>Grupos organizados asisten a zonas de recarga acuífera o bosques erosionados (como las faldas del Ajusco en el centro del país o zonas de Nuevo León) guiados por silvicultores autorizados. El trabajo en equipo implica trazar curvas de nivel, excavar cepas y sembrar especies nativas. El beneficio es doble: reconexión con la naturaleza (beneficio antiestrés) y un legado ecológico tangible.</p>
  <h3>Ensamble y Donación de Activos de Movilidad</h3>
  <p>Los equipos enfrentan pruebas de ensamble mecánico y control de calidad para armar bicicletas, sillas de ruedas o andaderas. La particularidad metodológica reside en el cierre: representantes de la fundación receptora asisten a recibir los activos directamente, creando un impacto emocional profundo que asocia el esfuerzo corporativo con un beneficio humano real.</p>

  <h2>Criterios Clave para un Voluntariado Exitoso</h2>
  <p>Para evitar que la dinámica se perciba como un ejercicio superficial ("greenwashing"), es imperativo asegurar:</p>
  <ul>
    <li><strong>Coherencia Interna:</strong> Los valores de la actividad deben reflejarse en las políticas diarias de la empresa.</li>
    <li><strong>Elección Democrática:</strong> Permitir que el equipo vote entre 2 o 3 fundaciones locales para apadrinar aumenta la implicación.</li>
    <li><strong>Evaluación del Impacto:</strong> Compartir posteriormente al equipo métricas de cuánto CO2 se captura o a cuántas familias benefició el voluntariado.</li>
  </ul>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <section className="section">
        <div className="container">
          <RelatedLinks title="Otros Recursos Relacionados" links={[{"href":"/actividades/outdoor/","label":"Dinámicas Outdoor","icon":"🌿"}]} />
        </div>
      </section>
    </>
  );
}