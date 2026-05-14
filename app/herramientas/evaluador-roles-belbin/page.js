'use client';
import { useState } from 'react';
import Breadcrumbs from '../../components/Breadcrumbs';

export default function Page() {
  const [votos, setVotos] = useState({ mental: 0, social: 0, accion: 0 });
  const [mostrado, setMostrado] = useState(false);

  const votar = (categoria) => {
    setVotos({ ...votos, [categoria]: votos[categoria] + 1 });
  };

  const obtenerGanador = () => {
    if (votos.mental > votos.social && votos.mental > votos.accion) return { t: 'Rol Predominante: MENTAL (Cerebro / Monitor Evaluador) 🧠', d: 'Tus aportaciones principales residen en la generación de ideas innovadoras, el análisis crítico de riesgos financieros u operativos, y el aporte de especialización técnica.' };
    if (votos.social > votos.mental && votos.social > votos.accion) return { t: 'Rol Predominante: SOCIAL (Coordinador / Cohesionador) 🤝', d: 'Tu fortaleza reside en la construcción de consensos, el liderazgo empático, el soporte socioafectivo a los integrantes estresados y la búsqueda de alianzas externas.' };
    if (votos.accion > votos.mental && votos.accion > votos.social) return { t: 'Rol Predominante: ACCIÓN (Impulsor / Implementador) 🚀', d: 'Brillas por tu orientación pragmática a resultados rápidos, urgencia frente a los plazos de entrega, y capacidad de aterrizar ideas abstractas.' };
    return { t: 'Perfil Holístico Equilibrado ⚖️', d: 'Posees una versatilidad conductual poco común que te permite transitar entre el análisis, la relación y la ejecución.' };
  };

  const maxVotos = votos.mental + votos.social + votos.accion;

  return (
    <>
      <section className="hero">
        <span className="hero-badge">🎭 Dinámica de Comportamiento</span>
        <h1>Test Autoevaluativo de Roles de Equipo (Metodología Belbin)</h1>
        <p>Análisis express de patrones de conducta para comprender la distribución de roles funcionales en entornos laborales de México.</p>
      </section>
      <div className="container">
        <Breadcrumbs items={[{label:'Inicio',href:'/'},{label:'Herramientas',href:'/herramientas/'},{label:'Evaluador de Roles Belbin'}]} />
        
        <section className="section">
          <div className="content">
            <h2>¿Qué son los Roles de Equipo de Meredith Belbin?</h2>
            <p>Meredith Belbin demostró en sus seminales estudios que el éxito sostenido de un equipo directivo no reside en contar con las mentes más brillantes, sino en la adecuada distribución y complementariedad de comportamientos.</p>
            <p>Un rol de equipo se define como la tendencia a comportarse, contribuir e interrelacionarse con los demás de una manera particular en el trabajo. La teoría identifica nueve roles clave segmentados en tres grandes dimensiones.</p>
          </div>
        </section>

        <div className="tool-container" style={{maxWidth:'850px',margin:'1rem auto 4rem auto',background:'var(--surface)',padding:'3rem',borderRadius:'var(--radius-lg)',border:'1px solid var(--border)',textAlign:'center'}}>
          {!mostrado ? (
            <>
              <h3 style={{marginBottom:'1.5rem'}}>Test de Orientación de Rol Cognitivo</h3>
              <p style={{marginBottom:'2rem',color:'var(--text-muted)'}}>De las siguientes frases que describen actitudes típicas, selecciona las 5 que más resuenen contigo (acumula 5 clics):</p>
              <div style={{display:'flex',flexDirection:'column',gap:'1.2rem'}}>
                <button className="btn btn-outline" style={{padding:'1.2rem',textAlign:'left'}} onClick={()=>votar('mental')}>«Prefiero tomar distancia, analizar los datos objetivos y planificar minuciosamente los riesgos.»</button>
                <button className="btn btn-outline" style={{padding:'1.2rem',textAlign:'left'}} onClick={()=>votar('social')}>«Me preocupa mantener el clima de cordialidad, mediar si hay roces personales.»</button>
                <button className="btn btn-outline" style={{padding:'1.2rem',textAlign:'left'}} onClick={()=>votar('accion')}>«Me enfoco en lo pragmático: establecer las tareas urgentes y empujar al grupo a actuar.»</button>
              </div>
              <div style={{marginTop:'2rem',fontWeight:'bold'}}>Registros: {maxVotos} de 5</div>
              {maxVotos >= 5 && <button className="btn btn-primary" style={{marginTop:'2rem',width:'100%'}} onClick={()=>setMostrado(true)}>Revelar Perfil</button>}
            </>
          ) : (
            <div className="result-box" style={{background:'linear-gradient(135deg, var(--surface-secondary), var(--surface))',padding:'3rem',borderRadius:'var(--radius-md)',border:'2px solid var(--primary-500)'}}>
              <div className="result-number" style={{fontSize:'1.8rem',fontWeight:'800',margin:'1.5rem 0'}}>{obtenerGanador().t}</div>
              <p>{obtenerGanador().d}</p>
              <button className="btn btn-secondary" style={{marginTop:'2.5rem'}} onClick={()=>{setVotos({mental:0,social:0,accion:0});setMostrado(false);}}>Reiniciar</button>
            </div>
          )}
        </div>

        <section className="section">
          <div className="content">
            <h2>Aplicación de los Roles en las Empresas Mexicanas</h2>
            <p>Conocer la mezcla de roles de un equipo directivo u operativo resulta vital por las siguientes razones:</p>
            <h3>1. Configuración de Células Ágiles e Innovadoras</h3>
            <p>Al conformar un comité de innovación o una célula ágil (Scrum), RRHH debe procurar un equilibrio estricto.</p>
            <h3>2. Identificación de Conflictos Estructurales de Rol</h3>
            <p>La mayoría de las fricciones en el trabajo no surgen por malicia, sino por incomprensión de roles recíprocos.</p>
          </div>
        </section>
      </div>
    </>
  );
}