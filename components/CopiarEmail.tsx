'use client';

import { useState } from 'react';

export default function CopiarEmail({ email }: { email: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      className="relative inline-grid rounded-full border border-basalto px-5 py-2.5 text-sm transition-colors duration-300 hover:bg-basalto hover:text-sillar-claro"
    >
      {/* Ambas etiquetas ocupan la misma celda para que el botón no cambie de tamaño */}
      <span
        className={`col-start-1 row-start-1 transition-all duration-300 ease-salida ${
          copiado ? '-translate-y-1 opacity-0' : 'opacity-100'
        }`}
      >
        Copiar email
      </span>
      <span
        className={`col-start-1 row-start-1 transition-all duration-300 ease-salida ${
          copiado ? 'opacity-100' : 'translate-y-1 opacity-0'
        }`}
        aria-hidden={!copiado}
      >
        Email copiado
      </span>
      <span className="sr-only" aria-live="polite">
        {copiado ? 'Email copiado al portapapeles' : ''}
      </span>
    </button>
  );
}
