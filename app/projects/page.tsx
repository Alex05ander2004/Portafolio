import type { Metadata } from 'next';
import { proyectos } from '@/lib/proyectos';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Proyectos' };

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
      <h1 className="titular t-pagina">Proyectos</h1>

      <p className="mt-10 max-w-[44ch] text-xl leading-snug sm:text-[1.375rem]">
        Aplicaciones web, móviles y de visión artificial, varias de ellas desplegadas en
        producción.
      </p>
      <p className="mt-6 max-w-[52ch] text-piedra">
        Algunas demos usan un plan gratuito de hosting: la primera visita puede tardar cerca
        de un minuto en cargar.
      </p>

      <ul className="mt-20 border-b border-linea">
        {proyectos.map((p) => (
          <li
            key={p.slug}
            id={p.slug}
            className="group grid scroll-mt-10 gap-5 border-t border-linea py-10 first:border-basalto md:grid-cols-[5rem_1fr_1fr] md:gap-8 md:py-12"
          >
            <span className="text-piedra tabular-nums md:pt-2">{p.anio}</span>

            <div>
              <h2 className="titular t-item transition-colors duration-300 group-hover:text-cielo">
                {p.titulo}
              </h2>
              {p.contexto && <p className="mt-3 text-sm font-medium">{p.contexto}</p>}
            </div>

            <div>
              <p className="max-w-[48ch] leading-relaxed">{p.descripcion}</p>
              <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-piedra">
                {p.stack.join(', ')}
              </p>
              <p className="mt-6 flex gap-7">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="enlace pb-0.5">
                    Ver demo
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="enlace pb-0.5">
                    Ver código
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-lg text-piedra">
        Laboratorios y ejercicios de curso en{' '}
        <a href={site.github} target="_blank" rel="noreferrer" className="enlace text-basalto">
          mi GitHub
        </a>
        .
      </p>
    </div>
  );
}
