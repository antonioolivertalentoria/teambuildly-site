import './globals.css';
import Script from 'next/script';
import Header from './components/Header';
import Footer from './components/Footer';

const GA_ID = 'G-JGFJR0ZRYJ';

export const metadata = {
  metadataBase: new URL('https://teambuildly.com'),
  title: {
    default: 'TeamBuildly — Guía de Team Building Corporativo en México',
    template: '%s | TeamBuildly',
  },
  description: 'La guía más completa de team building en México. Actividades, herramientas gratuitas, dinámicas de integración y recursos para transformar equipos de trabajo en empresas mexicanas.',
  keywords: ['team building México', 'actividades de integración', 'dinámicas empresariales', 'team building CDMX', 'team building corporativo'],
  authors: [{ name: 'TeamBuildly' }],
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://teambuildly.com',
    siteName: 'TeamBuildly',
    title: 'TeamBuildly — Guía de Team Building Corporativo en México',
    description: 'Actividades, herramientas y recursos para transformar equipos de trabajo en México.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeamBuildly — Team Building en México',
    description: 'La guía más completa de team building corporativo en México.',
  },
  alternates: {
    canonical: 'https://teambuildly.com',
    languages: { 'es-MX': 'https://teambuildly.com' },
  },
  robots: { index: true, follow: true },
  verification: { google: 'pkqM69s7PjGSf4sqWz7vmVTMzEj0nNQjFgd2SU1n8Ko' },
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TeamBuildly',
    url: 'https://teambuildly.com',
    description: 'Guía integral de team building corporativo en México',
    areaServed: { '@type': 'Country', name: 'México', sameAs: 'https://en.wikipedia.org/wiki/Mexico' },
  };
  const webSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TeamBuildly',
    url: 'https://teambuildly.com',
    inLanguage: 'es-MX',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://teambuildly.com/blog/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="es-MX">
      <head>
        <meta name="geo.region" content="MX" />
        <meta name="geo.placename" content="México" />
        <link rel="alternate" hrefLang="es-MX" href="https://teambuildly.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }} />
      </head>
      <body>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
