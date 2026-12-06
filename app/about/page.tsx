import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Sobre mí' };

const resumen = [
  {
    titulo: 'Formación',
    texto: `Décimo ciclo de Ingeniería de Sistemas en la Universidad Nacional de San Agustín de Arequipa. Egreso estimado: ${site.egreso}.`,
  },
  {
    titulo: 'Enfoque técnico',
    texto:
      'Frontend con React, Next.js y TypeScript, sobre APIs propias en NestJS, .NET o Django y PostgreSQL. También apps móviles con Kotlin y Flutter.',
  },
  {
    titulo: 'Qué busco',
    texto:
      'Prácticas preprofesionales en un equipo de desarrollo donde pueda aportar desde el primer día y seguir aprendiendo.',
  },
];

// Experiencia, de la más reciente a la más antigua
const experiencia = [
  {
    periodo: 'Abr. 2026 a hoy',
    rol: 'Desarrollador frontend',
    lugar: 'Derrama de Docentes, proyecto de Ingeniería de Software (UNSA)',
    puntos: [
      'Construyo el portal web en Next.js, React y TypeScript: maquetación responsiva, formularios con validación y consumo de la API propia.',
      'Implemento el flujo de autenticación en el cliente, con sesiones firmadas y códigos de activación, y valido la experiencia con usuarios finales reales antes del despliegue.',
    ],
  },
  {
    periodo: 'Ago. 2026',
    rol: 'Desarrollador freelance',
    lugar: 'Empresa de Transportes Falex E.I.R.L.',
    puntos: [
      'Diseñé e implementé una aplicación móvil a medida en Flutter: interfaz, formularios, validaciones y gestión de estado con Riverpod.',
      'Trabajé directamente con el cliente para relevar requerimientos y entregar una solución funcional en un plazo corto.',
    ],
  },
];

const certificaciones = [
  { nombre: 'Ruta Junior Cybersecurity Analyst', emisor: 'Cisco', fecha: 'Jul. 2025' },
  { nombre: 'Google Cloud Computing Foundations', emisor: 'Google', fecha: '' },
];

const idiomas = [
  { nombre: 'Español', nivel: 'Nativo' },
  { nombre: 'Inglés', nivel: 'Básico-intermedio' },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
      <h1 className="titular t-pagina">Sobre mí</h1>

      <p className="mt-10 max-w-[44ch] text-xl leading-snug sm:text-[1.375rem]">
        Me gusta entender el problema completo antes de escribir código: desde cómo se
        guardan los datos hasta cómo se siente usar la pantalla final.
      </p>

      <dl className="mt-20 grid gap-x-10 gap-y-10 border-t border-basalto pt-10 md:grid-cols-3">
        {resumen.map((e) => (
          <div key={e.titulo}>
            <dt className="font-semibold">{e.titulo}</dt>
            <dd className="mt-2 max-w-[36ch] leading-relaxed text-piedra">{e.texto}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-28 grid gap-8 md:grid-cols-[1fr_2fr]">
        <h2 className="titular t-seccion">Experiencia</h2>
        <ol>
          {experiencia.map((x) => (
            <li
              key={x.lugar}
              className="grid gap-2 border-t border-linea py-8 first:border-basalto sm:grid-cols-[9.5rem_1fr] sm:gap-6"
            >
              <span className="text-sm text-piedra tabular-nums sm:pt-1">{x.periodo}</span>
              <div>
                <p className="text-lg font-semibold">{x.rol}</p>
                <p className="text-piedra">{x.lugar}</p>
                <ul className="mt-4 max-w-[60ch] space-y-2 leading-relaxed">
                  {x.puntos.map((p) => (
                    <li
                      key={p}
                      className="relative pl-5 before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-2.5 before:bg-piedra"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-28 grid gap-8 md:grid-cols-[1fr_2fr]">
        <h2 className="titular t-seccion">Certificaciones e idiomas</h2>
        <div>
          <ul>
            {certificaciones.map((c) => (
              <li
                key={c.nombre}
                className="flex flex-col gap-1 border-t border-linea py-5 first:border-basalto sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span>
                  <span className="font-semibold">{c.nombre}</span>
                  <span className="text-piedra">, {c.emisor}</span>
                </span>
                {c.fecha && <span className="text-sm text-piedra tabular-nums">{c.fecha}</span>}
              </li>
            ))}
            {idiomas.map((i) => (
              <li
                key={i.nombre}
                className="flex items-baseline justify-between gap-6 border-t border-linea py-5 last:border-b"
              >
                <span className="font-semibold">{i.nombre}</span>
                <span className="text-sm text-piedra">{i.nivel}</span>
              </li>
            ))}
          </ul>
          <a href={site.cv} download="Willy_Huisa_CV.pdf" className="enlace mt-10 inline-block pb-0.5">
            Descargar CV completo (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
