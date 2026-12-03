import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-linea">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-piedra sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-basalto">Hecho en Arequipa, Perú</p>
          <p>16,40° S, 71,54° O</p>
        </div>
        <ul className="flex gap-7">
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" className="enlace hover:text-basalto">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="enlace hover:text-basalto">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="enlace hover:text-basalto">
              Email
            </a>
          </li>
        </ul>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
