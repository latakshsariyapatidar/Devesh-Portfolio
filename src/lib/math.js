export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Maps value from [start, end] to [0, 1], clamped. */
export const progressBetween = (value, start, end) => clamp((value - start) / (end - start));

export const smoothstep = (value, start, end) => {
  const t = progressBetween(value, start, end);
  return t * t * (3 - 2 * t);
};

/**
 * Maps 0..1 onto 0..count - 1, resting on every whole number so each step can be read.
 * The last step rests for longer.
 */
export function holdSteps(progress, count, hold = 0.35) {
  const last = count - 1;
  const position = clamp(progress) * (last + 0.6);
  const index = Math.floor(position);
  return index >= last ? last : index + smoothstep(position - index, hold, 1);
}
