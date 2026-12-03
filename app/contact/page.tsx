import type { Metadata } from 'next';
import CopiarEmail from '@/components/CopiarEmail';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Contacto' };

const redes = [
  { nombre: 'GitHub', detalle: 'Código de mis proyectos', href: site.github },
  { nombre: 'LinkedIn', detalle: 'Trayectoria y contacto profesional', href: site.linkedin },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
      <h1 className="titular t-pagina">Hablemos</h1>

      <p className="mt-10 max-w-[44ch] text-xl leading-snug sm:text-[1.375rem]">
        Busco prácticas preprofesionales y proyectos donde colaborar. Respondo en uno o dos
        días.
      </p>

      <div className="mt-20 border-t border-basalto pt-10">
        <a
          href={`mailto:${site.email}`}
          className="titular t-email inline-block break-all transition-colors duration-300 hover:text-cielo"
        >
          {site.email}
        </a>
        <div className="mt-8">
          <CopiarEmail email={site.email} />
        </div>
      </div>

      <ul className="mt-24 border-b border-linea">
        {redes.map((r) => (
          <li key={r.nombre} className="border-t border-linea">
            <a
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline justify-between gap-6 py-6"
            >
              <span className="titular t-item transition-colors duration-300 group-hover:text-cielo">
                {r.nombre}
              </span>
              <span className="text-right text-piedra">{r.detalle}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
