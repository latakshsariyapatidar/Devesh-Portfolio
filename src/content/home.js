export const hero = {
  intro: 'I’m a video editor. I\u00a0find the film hiding in your footage.',
  cta: 'Watch the work',
  hint: 'The strip is a negative. Move over it to see the picture.',
};

/**
 * One sentence, edited live. Segments with a `cut` number are removed in that order.
 * What has no `cut` is the final version, and has to read as a sentence on its own.
 */
export const trim = {
  segments: [
    { text: 'I' },
    { text: 'usually sit in a dark room with all of your footage and', cut: 1 },
    { text: 'cut' },
    { text: 'and trim and move things around', cut: 3 },
    { text: 'until' },
    { text: 'there is nothing left to take out and', cut: 2 },
    { text: 'only the story' },
    { text: 'you were trying to tell', cut: 4 },
    { text: 'is left.' },
  ],
  labels: ['First assembly', 'Rough cut', 'Second cut', 'Fine cut', 'Final cut'],
};

export const kinds = ['Reels', 'Motion graphics', 'Podcast edits', 'Music edits', 'Animated shorts', 'Visual effects', 'Explainers'];
