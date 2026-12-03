/*
  Curvas de nivel ilustrativas del volcán Misti (vista cenital).
  Se generan con funciones deterministas para que el servidor y el
  navegador produzcan exactamente el mismo SVG. La animación es solo CSS.
*/

const BASE = 2335; // altitud de Arequipa (m s. n. m.)
const CUMBRE = 5822; // altitud del Misti
const ANILLOS = 17;
const PUNTOS = 160;

type Curva = { d: string; maestra: boolean; cota: number; etiqueta?: { x: number; y: number } };

function curvas(): Curva[] {
  const out: Curva[] = [];
  for (let i = 0; i < ANILLOS; i++) {
    const t = i / (ANILLOS - 1);
    const radio = 262 * Math.pow(1 - t, 1.25) + 26;
    const amp = 0.1 * (1 - t) + 0.025;
    const cx = 300 + 22 * t;
    const cy = 312 - 26 * t;

    const pts: string[] = [];
    for (let k = 0; k <= PUNTOS; k++) {
      const a = (k / PUNTOS) * Math.PI * 2;
      const ruido =
        0.6 * Math.sin(2 * a + 1.3 + t * 0.9) +
        0.35 * Math.sin(3 * a + 0.4 - t * 1.2) +
        0.18 * Math.sin(5 * a + 2.1 + t * 2.4) +
        0.08 * Math.sin(9 * a + t * 5);
      const r = radio * (1 + amp * ruido);
      pts.push(`${k === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
    }

    const cota = Math.round((BASE + t * (CUMBRE - BASE)) / 50) * 50;
    const maestra = i % 4 === 0 && i < ANILLOS - 1;
    let etiqueta;
    if (maestra) {
      const a = -0.35;
      const ruido =
        0.6 * Math.sin(2 * a + 1.3 + t * 0.9) +
        0.35 * Math.sin(3 * a + 0.4 - t * 1.2) +
        0.18 * Math.sin(5 * a + 2.1 + t * 2.4) +
        0.08 * Math.sin(9 * a + t * 5);
      const r = radio * (1 + amp * ruido);
      etiqueta = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    }
    out.push({ d: pts.join(''), maestra, cota, etiqueta });
  }
  return out;
}

const DATOS = curvas();
// 5822 → "5 822" con espacio fino, como en la notación cartográfica
const fmt = (n: number) => `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}`;

export default function Topografia({ className = '' }: { className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 600 600" className="h-auto w-full overflow-visible" role="img" aria-labelledby="topo-titulo">
        <title id="topo-titulo">Curvas de nivel del volcán Misti, de 2 335 a 5 822 metros</title>
        {DATOS.map((c, i) => {
          const ultima = i === DATOS.length - 1;
          return (
            <path
              key={i}
              d={c.d}
              pathLength={1}
              fill="none"
              className="curva"
              style={{ '--i': i } as React.CSSProperties}
              stroke={ultima ? 'var(--color-cielo)' : 'var(--color-basalto)'}
              strokeOpacity={ultima ? 1 : c.maestra ? 0.75 : 0.3}
              strokeWidth={ultima ? 1.4 : c.maestra ? 1.1 : 0.7}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {DATOS.map((c, i) =>
          c.etiqueta ? (
            <text
              key={`e${i}`}
              x={c.etiqueta.x}
              y={c.etiqueta.y}
              className="cota fill-piedra text-[15px]"
              style={{ '--i': i, paintOrder: 'stroke', fontVariantNumeric: 'tabular-nums' } as React.CSSProperties}
              stroke="var(--color-sillar)"
              strokeWidth={7}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {fmt(c.cota)}
            </text>
          ) : null,
        )}
        <text
          x={322}
          y={286}
          className="cota fill-cielo text-[16px]"
          style={{ '--i': DATOS.length, fontWeight: 600 } as React.CSSProperties}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {fmt(CUMBRE)}
        </text>
      </svg>
      <figcaption className="hero-detalle mt-3 text-right text-sm text-piedra">
        Volcán Misti, visto desde arriba. Curvas ilustrativas.
      </figcaption>
    </figure>
  );
}
