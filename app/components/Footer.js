import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo" style={{color:'#fff'}}>Team<em>Buildly</em></Link>
          <p>La guía más completa de team building corporativo en México. Recursos, herramientas y actividades para transformar equipos de trabajo.</p>
        </div>
        <div>
          <h4>Actividades</h4>
          <Link href="/actividades/outdoor/">Outdoor</Link>
          <Link href="/actividades/indoor/">Indoor</Link>
          <Link href="/actividades/virtuales/">Virtuales</Link>
          <Link href="/actividades/rsc-sostenibilidad/">RSC</Link>
          <Link href="/actividades/rally-integracion/">Rally</Link>
          <Link href="/actividades/escape-room-corporativo/">Escape Room</Link>
          <Link href="/actividades/talleres-cocina/">Cocina</Link>
          <Link href="/actividades/gamificacion-empresarial/">Gamificación</Link>
        </div>
        <div>
          <h4>Ciudades</h4>
          <Link href="/ciudades/cdmx/">CDMX</Link>
          <Link href="/ciudades/monterrey/">Monterrey</Link>
          <Link href="/ciudades/guadalajara/">Guadalajara</Link>
          <Link href="/ciudades/cancun/">Cancún</Link>
          <Link href="/ciudades/puebla/">Puebla</Link>
          <Link href="/ciudades/queretaro/">Querétaro</Link>
          <Link href="/ciudades/merida/">Mérida</Link>
          <Link href="/ciudades/chihuahua/">Chihuahua</Link>
        </div>
        <div>
          <h4>Recursos</h4>
          <Link href="/herramientas/">Herramientas</Link>
          <Link href="/guia-completa/">Guía Completa</Link>
          <Link href="/psicologia-organizacional/">Psicología</Link>
          <Link href="/tendencias-2025/">Tendencias 2025</Link>
          <Link href="/objetivos/">Objetivos</Link>
          <Link href="/industrias/">Por Industria</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/legal/aviso-privacidad/">Aviso de Privacidad</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} TeamBuildly.com — Guía de Team Building en México. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
