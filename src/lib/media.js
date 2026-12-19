/** Files that `npm run media` builds for every project, named after its slug. */
export const getMedia = (slug) => ({
  full: `/videos/${slug}.mp4`,
  preview: `/videos/${slug}-preview.mp4`,
  poster: `/images/${slug}.jpg`,
  scrubber: `/images/${slug}-scrubber.jpg`,
});

/** Contact sheet of stills for the film strip in the hero. The grid mirrors scripts/media/config.js. */
export const stripSheet = { url: '/images/sheet-strip.jpg', columns: 5, rows: 6 };
