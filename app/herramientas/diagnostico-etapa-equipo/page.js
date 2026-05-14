'use client';
import { useState } from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';

export default function Page() {
  const [resp, setResp] = useState('');

  return (
    <>
      <section className="hero">
        <span className="hero-badge">📈 Evolución Grupal</span>
        <h1>Diagnóstico de la Fase del Equipo (Modelo de Tuckman)</h1>
        <p>Herramienta interactiva para situar la madurez de tu grupo de trabajo e identificar la intervención estratégica óptima.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Herramientas',href:'/herramientas/'},{label:'Diagnóstico de Etapa de Equipo'}]} />
        
        <section className="section">
          <div className="content">
            <h2>El Desarrollo de Grupos según Bruce Tuckman</h2>
            <p>En 1965, Bruce Tuckman postuló una teoría fundamental. Para lograr la excelencia y autonomía en resultados, todo grupo debe transitar cíclicamente por una secuencia de etapas evolutivas ineludibles.</p>
            <p>Identificar en qué fase se sitúa tu equipo permite calibrar tu estilo de liderazgo y seleccionar la dinámica específica.</p>
          </div>
        </section>

        <div className="tool-container" style={{maxWidth:'850px',margin:'1rem auto 4rem auto',background:'var(--surface)',padding:'3rem',borderRadius:'var(--radius-lg)',border:'1px solid var(--border)'}}>
          <h3 style={{textAlign:'center',marginBottom:'2rem'}}>Evaluador Rápido de Fase Evolutiva</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
            <button className="btn btn-outline" onClick={()=>setResp('forming')}><strong>Fase A (Forming):</strong> Integrantes apenas se conocen. Alta dependencia del líder.</button>
            <button className="btn btn-outline" onClick={()=>setResp('storming')}><strong>Fase B (Storming):</strong> Roces y discusiones frecuentes. Desafío de la autoridad.</button>
            <button className="btn btn-outline" onClick={()=>setResp('norming')}><strong>Fase C (Norming):</strong> Reglas compartidas. Compañerismo y apoyo mutuo.</button>
            <button className="btn btn-outline" onClick={()=>setResp('performing')}><strong>Fase D (Performing):</strong> Total autonomía y alineación enfocada a indicadores.</button>
          </div>

          {resp && (
            <div className="result-box" style={{marginTop:'3rem',background:'linear-gradient(135deg, var(--surface-secondary), var(--surface))',padding:'3rem',borderRadius:'var(--radius-md)',border:'2px solid var(--primary-500)'}}>
              <div className="result-number" style={{fontSize:'2rem',fontWeight:'800',margin:'1.5rem 0'}}>ETAPA: {resp.toUpperCase()}</div>
              <div style={{textAlign:'left',maxWidth:'700px',margin:'0 auto'}}>
                {resp === 'forming' && <p>Se recomiendan dinámicas rompehielos y sesiones estructuradas de clarificación de objetivos.</p>}
                {resp === 'storming' && <p>Se recomiendan talleres de mediación y sesiones formativas de comunicación asertiva.</p>}
                {resp === 'norming' && <p>Es el mejor momento para potenciar el sentido de pertenencia con olimpiadas recreativas.</p>}
                {resp === 'performing' && <p>Se recomiendan retos de innovación compleja y retiros ejecutivos anuales.</p>}
              </div>
            </div>
          )}
        </div>

        <section className="section">
          <div className="content">
            <h2>El Rol de Líder ante la Evolución de Tuckman</h2>
            <p>El estilo de gestión directiva debe transformarse en paralelo a la maduración del equipo:</p>
            <ul>
              <li><strong>Formación:</strong> Liderazgo Directivo y Orientador.</li>
              <li><strong>Conflicto:</strong> Liderazgo de Coaching y Entrenamiento.</li>
              <li><strong>Normalización:</strong> Liderazgo Apoyador y Facilitador.</li>
              <li><strong>Desempeño:</strong> Liderazgo de Delegación Plena y Mentoría.</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}