import { interpolate, useCurrentFrame } from 'remotion';
import { PriceTrend, ProductList, TrendArrow } from './Graphics';
import { easeOutProgress } from './motion';
import { Reveal } from './Stage';

export function HookScene() {
  return (
    <>
      <h1 className="headline hook-headline">¿Por qué<br />todo cuesta<br /><span className="mint">más?</span></h1>
      <Reveal start={9} className="hook-graphic">
        <PriceTrend />
      </Reveal>
    </>
  );
}

const beforePrice = 100_000;
const afterPrice = 110_000;
const money = new Intl.NumberFormat('es-CO');
const percentage = new Intl.NumberFormat('es-CO', { style: 'percent', signDisplay: 'always' });

type PriceCardProps = {
  label: string;
  value: number;
  barProgress: number;
  accent?: boolean;
};

function PriceCard({ label, value, barProgress, accent = false }: PriceCardProps) {
  return (
    <div className={`panel price-card${accent ? ' price-card--accent' : ''}`}>
      <div className="price-label">{label}</div>
      <div className="price">${money.format(value)}</div>
      <div className="price-track" aria-hidden="true">
        <div className="price-fill" style={{ transform: `scaleX(${barProgress})` }} />
      </div>
    </div>
  );
}

export function BasketScene() {
  const frame = useCurrentFrame();
  const beforeProgress = easeOutProgress(frame, 16, 44);
  const afterProgress = easeOutProgress(frame, 32, 78);
  const currentPrice = Math.round(interpolate(afterProgress, [0, 1], [beforePrice, afterPrice]));

  return (
    <>
      <h1 className="headline">La misma<br /><span className="mint">cesta</span></h1>
      <Reveal start={6} className="product-reveal">
        <ProductList />
      </Reveal>
      <div className="price-comparison">
        <Reveal start={11}>
          <PriceCard label="Antes" value={beforePrice} barProgress={beforeProgress * beforePrice / afterPrice} />
        </Reveal>
        <Reveal start={25}>
          <PriceCard label="Después" value={currentPrice} barProgress={currentPrice / afterPrice} accent />
        </Reveal>
      </div>
      <Reveal start={70} className="increase">
        <strong>{percentage.format((afterPrice - beforePrice) / beforePrice)}</strong>
        <span>en este ejemplo</span>
      </Reveal>
    </>
  );
}

export function ExplanationScene() {
  return (
    <>
      <h1 className="headline">Eso es<br /><span className="mint">inflación.</span></h1>
      <Reveal start={5} className="definition">
        <p>Los precios suben de forma generalizada y sostenida.</p>
      </Reveal>
      <div className="effects">
        <Reveal start={13} className="panel effect">
          <span>Precios</span>
          <TrendArrow direction="up" />
        </Reveal>
        <Reveal start={23} className="panel effect">
          <span>Poder adquisitivo</span>
          <TrendArrow direction="down" />
        </Reveal>
      </div>
      <Reveal start={33} className="takeaway">
        <p>Con el mismo dinero,</p>
        <strong>compras menos.</strong>
      </Reveal>
    </>
  );
}
