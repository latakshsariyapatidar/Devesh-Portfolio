import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import installer from '@ffmpeg-installer/ffmpeg';

const run = promisify(execFile);
const PARALLEL = 6;

export const ffmpeg = (...args) => run(installer.path, ['-v', 'error', '-y', ...args.map(String)]);

/** Cuts off letterbox bars, then fills width x height and crops what is left over. */
export const cover = ([width, height], picture = 1) =>
  `crop=iw:ih*${picture},scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height}`;

async function inBatches(items, size, task) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map((item, offset) => task(item, i + offset)));
  }
}

/** Grabs one still per frame ({ file, time, picture }) and lays them out in a single image. */
export async function buildSheet(frames, { columns, tile, output }) {
  const folder = await mkdtemp(path.join(tmpdir(), 'sheet-'));
  try {
    await inBatches(frames, PARALLEL, ({ file, time, picture }, index) =>
      ffmpeg('-ss', time, '-i', file, '-frames:v', 1, '-vf', cover(tile, picture), path.join(folder, `${index}.png`)),
    );
    const rows = Math.ceil(frames.length / columns);
    await ffmpeg(
      '-start_number', 0, '-i', path.join(folder, '%d.png'),
      '-vf', `tile=${columns}x${rows}`, '-frames:v', 1, '-q:v', 4, output,
    );
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}
