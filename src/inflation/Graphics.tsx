import type { ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { easeOutProgress } from './motion';

const priceTrend = 'M14 302 L117 272 L221 279 L328 216 L434 223 L536 150 L633 157 L750 58';

export function PriceTrend() {
  const frame = useCurrentFrame();
  const draw = easeOutProgress(frame, 23, 78);
  const endPoint = easeOutProgress(frame, 68, 82);

  return (
    <div className="panel trend-panel">
      <div className="chart-heading">Nivel de precios</div>
      <svg className="trend-chart" viewBox="0 0 786 364" role="img" aria-label="Curva ilustrativa de los precios en ascenso">
        <defs>
          <linearGradient id="price-area" x2="0" y2="1">
            <stop offset="0" stopColor="var(--red)" stopOpacity="0.24" />
            <stop offset="1" stopColor="var(--red)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="chart-grid" d="M0 37H786 M0 116H786 M0 195H786 M0 274H786 M0 353H786" />
        <path d={`${priceTrend} V353 H14 Z`} fill="url(#price-area)" opacity={easeOutProgress(frame, 58, 88)} />
        <path
          d={priceTrend}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          className="trend-line"
        />
        <g opacity={endPoint}>
          <circle cx="750" cy="58" r="26" fill="var(--red)" opacity="0.18" />
          <circle cx="750" cy="58" r="11" fill="var(--red)" />
        </g>
      </svg>
      <div className="axis-label">Tiempo <span aria-hidden="true">→</span></div>
    </div>
  );
}

const products = [
  { name: 'Pan', icon: <path d="M9 25a6 6 0 0 1-1-12c1-4 6-6 10-4 4-2 9 0 10 4a6 6 0 0 1-1 12v6H9Z M14 16l1 3m5-4 1 3" /> },
  { name: 'Leche', icon: <path d="M11 13l4-7h10l4 7v19H11Z M11 13h18M22 13v19m0-19 3-7m-10 13h3" /> },
  { name: 'Huevos', icon: <><path d="M17 26a6 6 0 0 1-12 0c0-4 3-8 6-8s6 4 6 8Z" /><path d="M32 23a8 8 0 0 1-16 0c0-5 4-11 8-11s8 6 8 11Z" /></> },
] satisfies { name: string; icon: ReactNode }[];

export function ProductList() {
  return (
    <ul className="products" aria-label="Productos del ejemplo">
      {products.map(({ name, icon }) => (
        <li key={name}>
          <svg viewBox="0 0 36 36" aria-hidden="true">{icon}</svg>
          {name}
        </li>
      ))}
    </ul>
  );
}

export function TrendArrow({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg viewBox="0 0 52 44" className={`trend-arrow trend-arrow--${direction}`} aria-hidden="true">
      <path d="M6 36 44 8 M26 8h18v18" />
    </svg>
  );
}
