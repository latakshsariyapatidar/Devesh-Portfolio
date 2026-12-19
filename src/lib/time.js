const pad = (value) => String(value).padStart(2, '0');

/** 1124 -> "18:44" */
export const formatRuntime = (seconds) => `${Math.floor(seconds / 60)}:${pad(Math.floor(seconds % 60))}`;

/** 61.5 -> "00:01:01:12" at 24 frames per second. */
export function formatTimecode(seconds, fps = 24) {
  const frames = Math.floor(seconds * fps);
  const parts = [
    Math.floor(frames / (fps * 3600)),
    Math.floor(frames / (fps * 60)) % 60,
    Math.floor(frames / fps) % 60,
    frames % fps,
  ];
  return parts.map(pad).join(':');
}
