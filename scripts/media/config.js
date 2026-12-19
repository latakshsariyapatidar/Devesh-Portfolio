/**
 * Where each project's master file is and which part of it to use.
 * content: [start, end] in seconds without the end card, used for previews and stills.
 * picture: share of the height inside baked-in letterbox bars, so the hero strip can crop them off.
 */
export const SOURCE_DIR = 'masters';

export const films = [
  { slug: 'burnt-polaroid', source: '0922 (1).mp4', format: 'horizontal', duration: 34.08, content: [0, 29], poster: 15.5 },
  { slug: 'red-eye', source: 'eye final video.mp4', format: 'horizontal', duration: 11.8, content: [0.3, 6.6], poster: 4 },
  { slug: 'bairan', source: 'export video.mp4', format: 'horizontal', duration: 42.84, content: [0.5, 37], poster: 25, picture: 0.8 },
  { slug: 'paper-trail', source: 'final video plus sfx.mp4', format: 'horizontal', duration: 15, content: [0, 10], poster: 4.4 },
  { slug: 'her-presence', source: 'bgmi.mp4', format: 'horizontal', duration: 29.14, content: [5, 25.7], poster: 6.6 },
  { slug: 'cold-start', source: 'gop gop.mp4', format: 'horizontal', duration: 13.72, content: [5.6, 13.7], poster: 5.8 },
  { slug: 'respect-the-process', source: 'devesh script aagain.mp4', format: 'vertical', duration: 18.5, content: [0.3, 13], poster: 11.2 },
  { slug: 'still-lonely', source: 'after effect edit.mp4', format: 'vertical', duration: 18.7, content: [0, 13.6], poster: 6 },
  { slug: 'whats-new', source: 'what is new bg music.mp4', format: 'vertical', duration: 10, content: [0.1, 9.9], poster: 4.6 },
  { slug: 'always-red', source: 'final viudeo.mp4', format: 'vertical', duration: 24.28, content: [0.8, 24], poster: 2.2 },
  { slug: 'no-audience', source: 'buld edit compleated.mp4', format: 'vertical', duration: 9.8, content: [0.3, 9.8], poster: 2.6 },
];

/** The negative in the hero: takes of consecutive frames, spliced together in this order. */
export const strip = {
  framesPerTake: 5,
  tile: [560, 392],
  takes: [
    { slug: 'burnt-polaroid', from: 14.7, to: 17.2 },
    { slug: 'red-eye', from: 1.1, to: 5.5 },
    { slug: 'paper-trail', from: 2.9, to: 4.9 },
    { slug: 'bairan', from: 20.3, to: 23 },
    { slug: 'cold-start', from: 5.6, to: 7.6 },
    { slug: 'her-presence', from: 5.2, to: 7.2 },
  ],
};

/** Stills under the player, sized so both formats end up about equally tall. */
export const scrubber = {
  horizontal: { frames: 8, tile: [320, 180] },
  vertical: { frames: 10, tile: [180, 320] },
};
