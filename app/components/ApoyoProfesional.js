export default function ApoyoProfesional({
  href = 'https://talentoria.com/teambuilding/',
  ancla = 'Talentoría',
  texto = 'Si después de leer esta guía quieres que alguien diseñe la experiencia completa para tu equipo, con un diagnóstico previo y una medición de resultados al terminar, el equipo de',
  cierre = 'hace programas de team building a la medida para empresas en todo México.',
}) {
  return (
    <section className="section">
      <div className="container content">
        <div
          style={{
            borderLeft: '4px solid var(--accent, #E5057B)',
            background: 'rgba(32, 120, 189, 0.06)',
            padding: '1.1rem 1.4rem',
            borderRadius: '0.5rem',
          }}
        >
          <p style={{ margin: 0 }}>
            {texto}{' '}
            <a href={href}>{ancla}</a>{' '}
            {cierre}
          </p>
        </div>
      </div>
    </section>
  );
}
