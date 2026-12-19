/**
 * Turns the master files into everything the site loads.
 *   npm run media              builds what is missing
 *   npm run media -- --force   rebuilds everything
 */
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { SOURCE_DIR, films, scrubber, strip } from './config.js';
import { buildSheet, ffmpeg } from './ffmpeg.js';

const VIDEOS = 'public/videos';
const IMAGES = 'public/images';
const isForced = process.argv.includes('--force');

const ENCODING = ['-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
/** Grainy footage would otherwise outgrow its master and stutter on slow connections. */
const BITRATE_CAP = ['-maxrate', '6M', '-bufsize', '12M'];
const SIZES = {
  horizontal: { full: '1920:1080', preview: '1280:720' },
  vertical: { full: '1080:1920', preview: '540:960' },
};

const findFilm = (slug) => films.find((film) => film.slug === slug);
const getMaster = (slug) => path.join(SOURCE_DIR, findFilm(slug).source);
const getStill = (slug, time) => ({ file: getMaster(slug), time, picture: findFilm(slug).picture });

/** count times spread evenly over [from, to], both ends included. */
const spread = (from, to, count) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

async function build(output, task) {
  if (existsSync(output) && !isForced) return;
  await task(output);
  console.log(`built ${output}`);
}

const encodeSilent = (slug, [from, to], output) =>
  ffmpeg(
    '-ss', from, '-t', to - from, '-i', getMaster(slug),
    '-vf', `scale=${SIZES[findFilm(slug).format].preview},setsar=1,fps=30`,
    ...ENCODING, '-crf', 25, '-an', output,
  );

async function buildFilm({ slug, format, duration, content, poster }) {
  const master = getMaster(slug);

  await build(`${VIDEOS}/${slug}.mp4`, (output) =>
    ffmpeg('-i', master, '-vf', `scale=${SIZES[format].full},setsar=1`, '-r', 30, ...ENCODING, '-crf', 22, ...BITRATE_CAP, '-c:a', 'aac', '-b:a', '160k', output),
  );
  await build(`${VIDEOS}/${slug}-preview.mp4`, (output) => encodeSilent(slug, content, output));
  await build(`${IMAGES}/${slug}.jpg`, (output) =>
    ffmpeg('-ss', poster, '-i', master, '-frames:v', 1, '-vf', `scale=${SIZES[format].full}`, '-q:v', 4, output),
  );
  await build(`${IMAGES}/${slug}-scrubber.jpg`, (output) => {
    const { frames, tile } = scrubber[format];
    // Each still stands for an equal slice of the film, end card included.
    const stills = Array.from({ length: frames }, (_, i) => ({ file: master, time: ((i + 0.5) / frames) * duration }));
    return buildSheet(stills, { columns: frames, tile, output });
  });
}

const buildStrip = () =>
  build(`${IMAGES}/sheet-strip.jpg`, (output) => {
    const frames = strip.takes.flatMap(({ slug, from, to }) =>
      spread(from, to, strip.framesPerTake).map((time) => getStill(slug, time)),
    );
    return buildSheet(frames, { columns: strip.framesPerTake, tile: strip.tile, output });
  });

await Promise.all([VIDEOS, IMAGES].map((folder) => mkdir(folder, { recursive: true })));
for (const film of films) await buildFilm(film);
await buildStrip();
