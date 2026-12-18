export const dynamic = 'force-static';

export default async function sitemap() {
  const baseUrl = 'https://teambuildly.com';

  const routes = [
    '',
    '/guia-completa/',
    '/psicologia-organizacional/',
    '/tendencias-2025/',
    
    '/actividades/',
    '/actividades/outdoor/',
    '/actividades/indoor/',
    '/actividades/virtuales/',
    '/actividades/rsc-sostenibilidad/',
    '/actividades/rally-integracion/',
    '/actividades/escape-room-corporativo/',
    '/actividades/talleres-cocina/',
    '/actividades/mindfulness-empresarial/',
    '/actividades/olimpiadas-empresariales/',
    '/actividades/gamificacion-empresarial/',

    '/ciudades/',
    '/ciudades/cdmx/',
    '/ciudades/monterrey/',
    '/ciudades/guadalajara/',
    '/ciudades/cancun/',
    '/ciudades/puebla/',
    '/ciudades/queretaro/',
    '/ciudades/merida/',
    '/ciudades/chihuahua/',

    '/objetivos/',
    '/objetivos/comunicacion-efectiva/',
    '/objetivos/liderazgo-empresarial/',
    '/objetivos/resolucion-conflictos/',
    '/objetivos/integracion-equipos-nuevos/',
    '/objetivos/reducir-rotacion-personal/',

    '/industrias/',
    '/industrias/tecnologia/',
    '/industrias/manufactura/',
    '/industrias/financiero/',

    '/herramientas/',
    '/herramientas/calculadora-presupuesto/',
    '/herramientas/test-clima-laboral/',
    '/herramientas/evaluador-roles-belbin/',
    '/herramientas/diagnostico-etapa-equipo/',

    '/blog/',
    '/blog/beneficios-team-building/',
    '/blog/como-organizar-evento-corporativo/',
    '/blog/dinamicas-resolucion-conflictos/',
    '/blog/roi-team-building/',
    '/blog/team-building-equipos-remotos/',
    '/blog/errores-comunes-team-building/',
    
    '/legal/aviso-privacidad/',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: route.includes('/blog/') || route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route.endsWith('/') && route.split('/').length === 3 ? 0.8 : 0.6,
  }));
}
