'use client';
import { useState } from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';
import FAQSection from '../../components/FAQSection';

export default function Page() {
  const [respuestas, setRespuestas] = useState({ q1: 3, q2: 3, q3: 3, q4: 3, q5: 3 });
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const preguntas = [
    { id: 'q1', txt: '¿Existe seguridad psicológica percibida y un flujo de comunicación libre de temor al reportar incidencias al liderazgo?' },
    { id: 'q2', txt: '¿Los objetivos estratégicos grupales están claramente establecidos y son comunicados sin ambigüedad semántica?' },
    { id: 'q3', txt: '¿El balance de cargas de trabajo previene el agotamiento crónico en las áreas de mayor demanda de la empresa?' },
    { id: 'q4', txt: '¿Se gestionan los conflictos de ideas con debates constructivos, evitando la personalización de discrepancias?' },
    { id: 'q5', txt: '¿Existe un sentido de orgullo y alineación moral genuina con los valores de la organización?' }
  ];

  const calcularPuntaje = () => {
    const sum = Object.values(respuestas).reduce((a, b) => a + Number(b), 0);
    if (sum >= 20) return { cat: 'Entorno Organizacional Altamente Favorable (Fase Óptima)', desc: 'Felicidades. Tu equipo demuestra cimientos sólidos de confianza. Se recomiendan intervenciones de alto rendimiento, retos complejos de innovación colaborativa o retiros ejecutivos orientados a la visión de largo plazo.' };
    if (sum >= 12) return { cat: 'Clima con Oportunidades de Mejora (Fase Preventiva)', desc: 'Atención. El equipo muestra síntomas de estancamiento o fricciones no resueltas. Es prudente programar talleres de comunicación asertiva, dinámicas de roles o un escape room.' };
    return { cat: 'Clima Organizacional con Alta Reactividad (Fase de Intervención Urgente)', desc: '¡Alerta! Las respuestas reflejan una desconexión grave, falta de rumbo o estrés laboral extendido. Es prioritario ejecutar un diagnóstico exhaustivo bajo los lineamientos de la NOM-035.' };
  };

  const res = calcularPuntaje();

  return (
    <>
      <section className="hero">
        <span className="hero-badge">📊 Auditoría de Clima</span>
        <h1>Test Rápido de Clima y Entorno Organizacional</h1>
        <p>Herramienta de autodiagnóstico clínico basada en variables psicométricas para estimar el grado de cohesión del equipo.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Herramientas',href:'/herramientas/'},{label:'Test de Clima Laboral'}]} />
        
        <section className="section">
          <div className="content">
            <h2>El Diagnóstico Previo como Imperativo de Gestión</h2>
            <p>En la disciplina del Desarrollo Organizacional (OD), existe un axioma fundamental: no se puede recetar un remedio antes de realizar un diagnóstico riguroso. Organizar un evento de integración sin evaluar el estatus quo del grupo de trabajo equivale a medicar a ciegas. Este cuestionario simplificado permite obtener una lectura preliminar, ágil y cuantitativa sobre la percepción compartida que los miembros tienen de la realidad organizacional.</p>
            <p>Esta herramienta no sustituye a la Guía de Referencia III oficial de la Secretaría del Trabajo, sino que opera como un "filtro clínico rápido" para líderes de área y profesionales de capital humano.</p>
          </div>
        </section>

        <div className="tool-container" style={{maxWidth:'800px',margin:'1rem auto 4rem auto',background:'var(--surface)',padding:'2.5rem',borderRadius:'var(--radius-lg)',border:'1px solid var(--border)'}}>
          {!mostrarResultado ? (
            <>
              {preguntas.map((p) => (
                <div className="form-group" key={p.id} style={{marginBottom:'2rem',paddingBottom:'1.5rem',borderBottom:'1px solid var(--border)'}}>
                  <label className="form-label" style={{fontWeight:'600',marginBottom:'1rem'}}>{p.txt}</label>
                  <div style={{display:'flex',justifyContent:'space-between',gap:'0.5rem'}}>
                    {[1,2,3,4,5].map(v => (
                      <button key={v} 
                        style={{flex:1,padding:'0.8rem',background:respuestas[p.id]===v?'var(--primary-600)':'var(--surface-secondary)',color:respuestas[p.id]===v?'white':'var(--text-primary)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',cursor:'pointer',fontWeight:'600'}}
                        onClick={()=>setRespuestas({...respuestas,[p.id]:v})}>
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button className="btn btn-primary" style={{width:'100%',padding:'1.2rem'}} onClick={()=>setMostrarResultado(true)}>Calcular Estatus de Cohesión</button>
            </>
          ) : (
            <div className="result-box" style={{background:'linear-gradient(135deg, var(--surface-secondary), var(--surface))',padding:'3rem',borderRadius:'var(--radius-md)',border:'2px solid var(--primary-500)',textAlign:'center'}}>
              <h3 style={{fontSize:'0.9rem',color:'var(--primary-600)'}}>Estatus Diagnosticado del Equipo</h3>
              <div className="result-number" style={{fontSize:'1.8rem',fontWeight:'800',margin:'1.5rem 0'}}>{res.cat}</div>
              <p style={{maxWidth:'650px',margin:'0 auto'}}>{res.desc}</p>
              <button className="btn btn-secondary" style={{marginTop:'2.5rem'}} onClick={()=>setMostrarResultado(false)}>Reiniciar Diagnóstico</button>
            </div>
          )}
        </div>

        <section className="section">
          <div className="content">
            <h2>Interpretación de Resultados y Enfoque NOM-035</h2>
            <p>El puntaje acumulado en esta evaluación diagnóstica rápida debe encuadrarse bajo el marco de la **Norma Oficial Mexicana NOM-035-STPS**, la cual exige que los centros de trabajo adopten acciones de control.</p>
            <h3>Nivel Óptimo (20 - 25 puntos)</h3>
            <p>Los equipos en esta categoría demuestran una cultura sólida y alta seguridad psicológica. Se debe priorizar el reconocimiento de logros y el desarrollo continuo.</p>
            <h3>Nivel Preventivo (12 - 19 puntos)</h3>
            <p>Muestra que existen áreas de fricción silentes. Es el momento estratégico más rentable para intervenir. Es altamente recomendable agendar dinámicas de integración.</p>
            <h3>Nivel de Crisis (5 - 11 puntos)</h3>
            <p>Un entorno organizacional adverso incrementa las quejas por violencia laboral, ausentismo por fatiga y rotación de talento. Es urgente intervenir.</p>
          </div>
        </section>
      </div>
      <FAQSection faqs={[]} />
    </>
  );
}