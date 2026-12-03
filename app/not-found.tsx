import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-16">
      <h1 className="titular t-pagina">Fuera del mapa</h1>
      <p className="mt-10 max-w-[44ch] text-xl leading-snug sm:text-[1.375rem]">
        Esta página no existe o cambió de dirección.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block rounded-full bg-basalto px-6 py-3 text-sillar-claro transition-colors duration-300 hover:bg-cielo"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
