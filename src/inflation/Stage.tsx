import type { PropsWithChildren } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { easeOutProgress } from './motion';
import { transitionFrames } from './timing';

export function Stage({ children }: PropsWithChildren) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = (frame + 1) / durationInFrames;

  return (
    <AbsoluteFill className="stage" lang="es">
      <header className="stage-header">
        <span className="header-mark" />
        Economía cotidiana
      </header>
      {children}
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </AbsoluteFill>
  );
}

type SceneProps = PropsWithChildren<{
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
}>;

export function Scene({ children, durationInFrames, fadeIn = true, fadeOut = true }: SceneProps) {
  const frame = useCurrentFrame();
  const transitionEnd = transitionFrames - 1;
  // Solapa solo el final de la salida con el inicio de la entrada para mantener legibles los títulos.
  const exitEnd = Math.ceil(transitionEnd / 2) + 1;
  const entryStart = transitionEnd - exitEnd;
  const entry = fadeIn ? fadeProgress(frame, entryStart, transitionEnd) : 1;
  const exit = fadeOut ? fadeProgress(frame - (durationInFrames - transitionFrames), 0, exitEnd) : 0;

  return (
    <section
      className="scene"
      style={{ opacity: entry * (1 - exit), transform: `translateY(${(1 - entry - exit) * 28}px)` }}
    >
      {children}
    </section>
  );
}

function fadeProgress(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

type RevealProps = PropsWithChildren<{ start: number; className?: string }>;

export function Reveal({ children, start, className }: RevealProps) {
  const progress = easeOutProgress(useCurrentFrame(), start, start + 19);

  return (
    <div className={className} style={{ opacity: progress, transform: `translateY(${32 * (1 - progress)}px)` }}>
      {children}
    </div>
  );
}
