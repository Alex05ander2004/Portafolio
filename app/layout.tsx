import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import { ViewTransition } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, desarrollador full stack`,
    template: `%s | ${site.shortName}`,
  },
  description:
    'Estudiante de último año de Ingeniería de Sistemas en la UNSA, Arequipa. Desarrollo web full stack con React, Next.js, NestJS, .NET y PostgreSQL, y apps móviles con Kotlin y Flutter.',
  openGraph: {
    type: 'website',
    url: '/',
    locale: 'es_PE',
    title: `${site.name}, desarrollador full stack`,
    description:
      'Estudiante de último año de Ingeniería de Sistemas en Arequipa. Busco prácticas preprofesionales.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body className="flex min-h-screen flex-col bg-sillar font-sans text-basalto antialiased">
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-basalto px-4 py-2 text-sm text-sillar-claro focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <ViewTransition>
          <main id="contenido" className="flex-1">{children}</main>
        </ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
