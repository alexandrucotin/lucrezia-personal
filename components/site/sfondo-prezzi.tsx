/**
 * Sfondo della sezione PriceLabs: un calendario di tariffe giornaliere
 * attraversato da una curva di domanda. Puramente decorativo: i prezzi sono
 * inventati e gli screen reader lo ignorano.
 *
 * Funzione pura, senza numeri casuali: il disegno e' identico a ogni render.
 */

const COLONNE = 16;
const RIGHE = 8;
const CELLA = { larghezza: 120, altezza: 80 };
const LARGHEZZA = COLONNE * CELLA.larghezza;
const ALTEZZA = RIGHE * CELLA.altezza;

const celle = Array.from({ length: COLONNE * RIGHE }, (_, indice) => {
  const colonna = indice % COLONNE;
  const riga = Math.floor(indice / COLONNE);
  const weekend = colonna % 7 === 4 || colonna % 7 === 5;
  const stagione = 0.5 + 0.5 * Math.sin(colonna / 2.6 + riga * 0.55);
  /* Domanda del giorno, da 0 a 1: decide prezzo e luminosita' della cella. */
  const domanda = Math.min(1, stagione * 0.65 + (weekend ? 0.35 : 0));

  return {
    x: colonna * CELLA.larghezza,
    y: riga * CELLA.altezza,
    giorno: (indice % 30) + 1,
    prezzo: Math.round(84 + domanda * 132 + ((indice * 37) % 9)),
    fondo: (0.03 + domanda * 0.17).toFixed(2),
    testo: (0.5 + domanda * 0.35).toFixed(2),
  };
});

type Punto = [x: number, y: number];

/* Il riquadro copre il centro della sezione: la curva deve passare dove
   resta visibile, cioe' sotto a sinistra e sopra a destra. Sugli schermi
   stretti si vede solo la fascia centrale del disegno, e serve una curva
   piu' ripida che stia tutta li' dentro. */
const CURVA_LARGA: Punto[] = [
  [0, 590],
  [180, 560],
  [360, 575],
  [560, 520],
  [760, 440],
  [960, 330],
  [1160, 250],
  [1340, 130],
  [1500, 95],
  [1680, 60],
  [1920, 85],
];
const CURVA_STRETTA: Punto[] = [
  [560, 610],
  [790, 600],
  [890, 565],
  [1030, 90],
  [1120, 45],
  [1360, 30],
];

function tracciato(punti: Punto[]) {
  return punti
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [xPrima, yPrima] = punti[i - 1];
      const mezzo = (xPrima + x) / 2;
      return `C${mezzo},${yPrima} ${mezzo},${y} ${x},${y}`;
    })
    .join(" ");
}

function Curva({ punti, className }: { punti: Punto[]; className: string }) {
  return (
    <g className={className}>
      <path d={tracciato(punti)} className="fill-none stroke-ochre" strokeWidth="3.5" />
      {punti.slice(1, -1).map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="5"
          className="fill-sage-deep stroke-ochre"
          strokeWidth="3"
        />
      ))}
    </g>
  );
}

export function SfondoPrezzi({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${LARGHEZZA} ${ALTEZZA}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      {celle.map(({ x, y, fondo }) => (
        <rect
          key={`${x}-${y}`}
          x={x + 2}
          y={y + 2}
          width={CELLA.larghezza - 4}
          height={CELLA.altezza - 4}
          className="fill-sage-tint"
          fillOpacity={fondo}
        />
      ))}

      {/* Sotto i numeri, cosi' non li copre. */}
      <Curva punti={CURVA_LARGA} className="hidden lg:block" />
      <Curva punti={CURVA_STRETTA} className="lg:hidden" />

      <g className="fill-paper font-mono">
        {celle.map(({ x, y, giorno, prezzo, testo }) => (
          <g key={`${x}-${y}`}>
            <text x={x + 14} y={y + 24} fontSize="11" fillOpacity="0.45">
              {giorno}
            </text>
            <text x={x + 14} y={y + 60} fontSize="19" fillOpacity={testo}>
              {`€${prezzo}`}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
