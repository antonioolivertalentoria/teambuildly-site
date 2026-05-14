'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">Team<em>Buildly</em></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? '✕' : '☰'}
        </button>
        <nav className={`nav${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          <Link href="/actividades/">Actividades</Link>
          <Link href="/ciudades/">Ciudades</Link>
          <Link href="/objetivos/">Objetivos</Link>
          <Link href="/herramientas/">Herramientas</Link>
          <Link href="/guia-completa/">Guía Completa</Link>
          <Link href="/blog/">Blog</Link>
        </nav>
      </div>
    </header>
  );
}
