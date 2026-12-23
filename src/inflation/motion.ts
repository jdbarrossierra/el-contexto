import { Easing, interpolate } from 'remotion';

const easeOut = Easing.out(Easing.cubic);

export function easeOutProgress(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], {
    easing: easeOut,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}
