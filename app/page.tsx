import Link from 'next/link';
import Topografia from '@/components/Topografia';
import { proyectos } from '@/lib/proyectos';
import { site } from '@/lib/site';

const stack = [
  {
    area: 'Interfaz',
    detalle: 'Lo que la persona ve y usa.',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    area: 'Servidor y datos',
    detalle: 'Donde viven las reglas y la información.',
    tools: ['Node.js', 'NestJS', '.NET', 'Django', 'PostgreSQL', 'Prisma'],
  },
  {
    area: 'Móvil',
    detalle: 'Aplicaciones nativas y multiplataforma.',
    tools: ['Kotlin', 'Jetpack Compose', 'Flutter'],
  },
  {
    area: 'Flujo de trabajo',
    detalle: 'Cómo llevo el código de mi máquina a producción.',
    tools: ['Git', 'Docker', 'GitHub Actions', 'Linux', 'Figma'],
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-y-12 px-5 pt-10 pb-24 sm:px-8 md:grid-cols-[1.15fr_1fr] md:gap-x-10 md:pt-16 md:pb-32">
        <div>
          <p className="hero-detalle mb-8 text-piedra">Arequipa, Perú, a 2 335 m de altura</p>

          <h1 className="hero-nombre titular t-hero">
            <span>Willy</span>
            <span>Alexander</span>
            <span>Huisa Pérez</span>
          </h1>

          <div className="hero-detalle">
            <p className="mt-8 max-w-[38ch] text-lg leading-snug sm:text-xl">
              Estudio Ingeniería de Sistemas y construyo aplicaciones web y móviles completas,
              de la base de datos a la interfaz.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/projects"
                className="rounded-full bg-basalto px-6 py-3 text-sillar-claro transition-colors duration-300 hover:bg-cielo"
              >
                Ver proyectos
              </Link>
              <a href={site.cv} className="enlace pb-0.5" download="Willy_Huisa_CV.pdf">
                Descargar CV (PDF)
              </a>
            </div>

            <p className="mt-12 flex items-center gap-3 text-sm text-piedra">
              <span className="latido inline-block h-2 w-2 rounded-full bg-cielo" aria-hidden="true" />
              Disponible para prácticas preprofesionales
            </p>
          </div>
        </div>

        <Topografia className="mx-auto w-full max-w-[520px] md:max-w-none" />
      </section>

      {/* Stack */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 border-t border-basalto pt-8 md:grid-cols-[1fr_2fr]">
          <h2 className="titular t-seccion">Con qué trabajo</h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-piedra md:pt-2">
            Prefiero entender el problema completo antes de escribir código. Estas son las
            herramientas con las que hoy resuelvo cada capa de una aplicación.
          </p>
        </div>

        <dl className="mt-16">
          {stack.map((s) => (
            <div
              key={s.area}
              className="grid gap-3 border-t border-linea py-8 md:grid-cols-[1fr_2fr] md:gap-6"
            >
              <dt>
                <span className="block text-lg font-semibold">{s.area}</span>
                <span className="text-sm text-piedra">{s.detalle}</span>
              </dt>
              <dd className="text-[clamp(1.25rem,2.2vw,1.625rem)] leading-snug font-medium">
                {s.tools.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Trabajo reciente */}
      <section className="mx-auto mt-32 max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 border-t border-basalto pt-8 md:grid-cols-[1fr_2fr]">
          <h2 className="titular t-seccion">Trabajo reciente</h2>
          <ul>
            {proyectos.slice(0, 3).map((p) => (
              <li key={p.slug} className="border-b border-linea first:pt-0">
                <Link
                  href={`/projects#${p.slug}`}
                  className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <span className="titular t-item transition-colors duration-300 group-hover:text-cielo">
                    {p.titulo}
                  </span>
                  <span className="text-piedra sm:text-right">{p.stack.slice(0, 3).join(', ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 md:ml-[33.333%] md:pl-4">
          <Link href="/projects" className="enlace pb-0.5">
            Ver los {proyectos.length} proyectos
          </Link>
        </p>
      </section>

      {/* Contacto */}
      <section className="mx-auto mt-32 max-w-6xl px-5 sm:px-8">
        <div className="rounded-[2rem] bg-rosado px-7 py-14 sm:px-12 md:py-20">
          <p className="max-w-[36ch] text-lg leading-snug sm:text-xl">
            ¿Tu equipo busca practicantes? Me encantaría conversar.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="titular t-email mt-6 inline-block break-all transition-colors duration-300 hover:text-cielo"
          >
            {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
