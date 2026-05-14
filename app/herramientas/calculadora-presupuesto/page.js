'use client';
import { useState } from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';

export default function Page() {
  const [asistentes, setAsistentes] = useState(20);
  const [formato, setFormato] = useState('indoor');
  const [catering, setCatering] = useState('basico');
  const [sede, setSede] = useState('oficina');

  const calcular = () => {
    let base = 8000;
    if (formato === 'outdoor') base = 18000;
    if (formato === 'virtual') base = 4000;
    let costoSede = 0;
    if (sede === 'hotel') costoSede = 12000;
    if (sede === 'campo') costoSede = 15000;
    let costoCatering = 0;
    if (catering === 'basico') costoCatering = 350 * asistentes;
    if (catering === 'premium') costoCatering = 850 * asistentes;
    let variableActividad = 0;
    if (formato === 'indoor') variableActividad = 150 * asistentes;
    if (formato === 'outdoor') variableActividad = 300 * asistentes;
    if (formato === 'virtual') variableActividad = 50 * asistentes;
    const subtotal = base + costoSede + costoCatering + variableActividad;
    const contingencia = subtotal * 0.1;
    return Math.round(subtotal + contingencia);
  };

  const total = calcular();

  const faqs = [
    { q: '¿Por qué varían tanto los costos entre CDMX, Monterrey y otras ciudades?', a: 'El costo de transporte, el precio de renta de venues exclusivos (haciendas, jardines) y el catering de hoteles es significativamente mayor en la zona de Santa Fe (CDMX) y San Pedro Garza García (Monterrey) que en urbes como Mérida o Querétaro. Nuestra calculadora utiliza una media ponderada para México.' },
    { q: '¿Es deducible de impuestos la inversión en team building para mi empresa?', a: 'Sí, bajo las leyes del SAT en México, los gastos destinados a la capacitación, integración laboral y previsión social (incluyendo el fomento del clima laboral exigido por la NOM-035) pueden ser 100% deducibles si están debidamente respaldados con facturas fiscales, contratos y evidencia fotográfica de la capacitación vivencial.' }
  ];

  return (
    <>
      <section className="hero">
        <span className="hero-badge">🧮 Planificación Financiera</span>
        <h1>Calculadora de Presupuesto de Team Building en México</h1>
        <p>Herramienta algorítmica gratuita para la estimación de costos operativos de eventos corporativos e integración laboral.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Herramientas',href:'/herramientas/'},{label:'Calculadora de Presupuesto'}]} />
        
        <section className="section">
          <div className="content">
            <h2>Importancia del Presupuesto en la Gestión de Talento y RRHH</h2>
            <p>La asignación de partidas financieras para el desarrollo del clima laboral y la capacitación vivencial es una de las responsabilidades más complejas de la gerencia de Recursos Humanos en las organizaciones mexicanas. La falta de una estimación inicial confiable suele retrasar la aprobación de proyectos por parte de la dirección de finanzas, lo que a su vez frena las intervenciones urgentes de mitigación del estrés laboral o resolución de conflictos.</p>
            <p>Esta calculadora algorítmica ha sido diseñada integrando variables reales de costos recopilados en el mercado mexicano actual (2025). Contempla factores críticos como la cantidad de personal (escalabilidad), el tipo de locación, el impacto de los suministros alimenticios y la complejidad logística de las dinámicas presenciales versus las soluciones híbridas o digitales.</p>
            
            <h3>Metodología de Cálculo de Costos Corporativos</h3>
            <p>El algoritmo desglosa la inversión corporativa en cuatro pilares volumétricos esenciales:</p>
            <ul>
              <li><strong>Costo Base de Facilitación:</strong> Representa los honorarios profesionales del consultor o facilitador certificado que diseña las analogías y dirige el debriefing metodológico. Las actividades al aire libre conllevan honorarios de staff técnico adicional de seguridad.</li>
              <li><strong>Carga Operativa Directa (Sede):</strong> Costos fijos de renta de espacios adecuados para la actividad, que varían dramáticamente según el nivel de exclusividad o los servicios hoteleros.</li>
              <li><strong>Costos Variables por Persona (Catering):</strong> La alimentación de la plantilla representa frecuentemente entre el 30% y el 50% del presupuesto total del evento de integración.</li>
              <li><strong>Insumos y Materiales de Dinámicas:</strong> Desgaste de equipo lúdico, rompecabezas, cofres inteligentes y papelería especializada requerida según el formato.</li>
            </ul>
          </div>
        </section>

        <div className="tool-container" style={{maxWidth:'850px',margin:'1rem auto 4rem auto',background:'var(--surface)',padding:'2.5rem',borderRadius:'var(--radius-lg)',boxShadow:'var(--shadow-lg)',border:'1px solid var(--border)'}}>
          <h3 style={{textAlign:'center',marginBottom:'2rem'}}>Parámetros de Cotización de Evento</h3>
          <div className="form-group">
            <label className="form-label">Número de Colaboradores / Asistentes</label>
            <input type="number" className="form-input" value={asistentes} onChange={(e)=>setAsistentes(Number(e.target.value))} min="5" max="1000" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Formato Metodológico y Logístico</label>
            <select className="form-select" value={formato} onChange={(e)=>setFormato(e.target.value)}>
              <option value="indoor">Indoor / Dinámicas en Interiores y Salas ($)</option>
              <option value="outdoor">Outdoor / Aventura, Rallies y Retos de Campo ($$$)</option>
              <option value="virtual">Virtual / Plataformas Digitales Remotas ($)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Régimen Alimenticio (Catering por Persona)</label>
            <select className="form-select" value={catering} onChange={(e)=>setCatering(e.target.value)}>
              <option value="ninguno">Sin Servicio de Alimentos</option>
              <option value="basico">Coffee Break Continuo + Almuerzo Box Lunch ($350 MXN p/p)</option>
              <option value="premium">Catering Completo: Desayuno Buffete + Comida en 3 Tiempos ($850 MXN p/p)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Ubicación Física (Sede / Venue)</label>
            <select className="form-select" value={sede} onChange={(e)=>setSede(e.target.value)}>
              <option value="oficina">Uso de Instalaciones Propias del Cliente ($0 MXN)</option>
              <option value="hotel">Salón para Eventos en Hotel de Negocios / Centro Convenciones</option>
              <option value="campo">Hacienda Exclusiva, Jardín Reservado o Reserva Ecológica</option>
            </select>
          </div>

          <div className="result-box" style={{marginTop:'2.5rem',background:'linear-gradient(135deg, var(--surface-secondary), var(--surface))',padding:'2.5rem',borderRadius:'var(--radius-md)',border:'2px dashed var(--primary-500)',textAlign:'center'}}>
            <span style={{fontSize:'0.9rem',textTransform:'uppercase',letterSpacing:'1px',color:'var(--primary-600)',fontWeight:'bold'}}>Presupuesto Estimado Final (MXN)</span>
            <div className="result-number" style={{fontSize:'3.5rem',fontWeight:'800',color:'var(--text-primary)',margin:'1rem 0'}}>{'$'} {total.toLocaleString('es-MX')}</div>
            <p style={{fontSize:'0.85rem',color:'var(--text-muted)',maxWidth:'600px',margin:'0 auto'}}>Este monto ya contempla un margen sugerido del 10% para imprevistos logísticos y de protección civil recomendados en México.</p>
          </div>
        </div>

        <section className="section">
          <div className="content">
            <h2>Guía de Interpretación y Negociación Financiera</h2>
            <p>Una vez obtenido el resultado estimado de la calculadora, los directores de talento y gerentes de capital humano deben considerar los siguientes factores geopolíticos y económicos mexicanos antes de la presentación del reporte ejecutivo:</p>
            
            <h3>1. El Factor Temporal en la Disponibilidad de Sede</h3>
            <p>En México, las tarifas hoteleras y de haciendas de eventos fluctúan marcadamente de acuerdo a la estacionalidad. La "temporada alta" de eventos de integración corporativa coincide con el último trimestre del año (octubre, noviembre, diciembre) impulsada por la planeación de cierres anuales y festividades de fin de año. Organizar el team building en estas fechas puede elevar el costo de la sede hasta en un 35% respecto al monto referenciado por esta herramienta.</p>

            <h3>2. Ubicación y Viáticos de Transporte</h3>
            <p>Si el evento requiere el desplazamiento a sedes fuera del corredor urbano inmediato (por ejemplo, transportar personal desde la Ciudad de México a la Sierra de Querétaro o a Morelos), se debe prever la adición de costos de transporte en autobús corporativo privado, los cuales oscilan entre $12,000 y $18,000 MXN por unidad de 40 plazas.</p>

            <h3>3. Deducibilidad Fiscal y Cumplimiento NOM-035</h3>
            <p>Para optimizar la aprobación de este gasto ante la junta directiva, es crítico estructurar legalmente la requisición de fondos. La justificación administrativa idónea debe documentarse como "Intervención de Desarrollo Organizacional y Mitigación de Factores de Riesgo Psicosocial (NOM-035-STPS-2018)".</p>
          </div>
        </section>
      </div>
      <FAQSection faqs={faqs} />
    </>
  );
}