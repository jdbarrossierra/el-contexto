import { Sequence } from 'remotion';
import { BasketScene, ExplanationScene, HookScene } from './Scenes';
import { Scene, Stage } from './Stage';
import { scenes } from './timing';
import './inflation.css';

export function InflationDemo() {
  return (
    <Stage>
      <Sequence name="Pregunta" {...scenes.hook}>
        <Scene durationInFrames={scenes.hook.durationInFrames} fadeIn={false}>
          <HookScene />
        </Scene>
      </Sequence>
      <Sequence name="La misma cesta" {...scenes.basket}>
        <Scene durationInFrames={scenes.basket.durationInFrames}>
          <BasketScene />
        </Scene>
      </Sequence>
      <Sequence name="Poder adquisitivo" {...scenes.explanation}>
        <Scene durationInFrames={scenes.explanation.durationInFrames} fadeOut={false}>
          <ExplanationScene />
        </Scene>
      </Sequence>
    </Stage>
  );
}
