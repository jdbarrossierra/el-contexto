const fps = 30;

export const video = {
  fps,
  width: 1080,
  height: 1920,
  durationInFrames: 15 * fps,
};

export const transitionFrames = 12;

// Cada corte cae en la mitad de una transición compartida por las dos escenas.
const lead = transitionFrames / 2;
const basketCut = 4 * fps;
const explanationCut = 9.5 * fps;

export const scenes = {
  hook: { from: 0, durationInFrames: basketCut + lead },
  basket: {
    from: basketCut - lead,
    durationInFrames: explanationCut - basketCut + transitionFrames,
  },
  explanation: {
    from: explanationCut - lead,
    durationInFrames: video.durationInFrames - explanationCut + lead,
  },
};
