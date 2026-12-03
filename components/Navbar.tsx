'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { nav, site } from '@/lib/site';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="titular text-2xl tracking-tight"
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          {site.shortName}
        </Link>

        <ul className="hidden gap-9 text-[0.95rem] md:flex">
          {nav.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="enlace pb-0.5 text-piedra hover:text-basalto aria-[current=page]:text-basalto"
                aria-current={pathname === l.href ? 'page' : undefined}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="text-[0.95rem] md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      <div
        id="menu-movil"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-salida md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <ul className="min-h-0 px-5 sm:px-8" inert={!open}>
          {nav.map((l) => (
            <li key={l.href} className="border-t border-linea last:border-b">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="titular block py-4 text-3xl"
                aria-current={pathname === l.href ? 'page' : undefined}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
