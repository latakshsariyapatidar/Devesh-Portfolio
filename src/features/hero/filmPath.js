/**
 * Route of the strip through the name, as fractions of the visible world:
 * x and y of its half width and height, z in world units. The letters sit at z = 0,
 * so the sign of z decides whether the strip passes in front of them or behind.
 */
const LANDSCAPE = [
  { at: [-1.4, -0.3, 0.5], roll: 0.2 },
  { at: [-0.9, -0.16, 0.9], roll: 0.1 },
  { at: [-0.52, 0.28, 0.2], roll: -0.35 },
  { at: [-0.22, 0.5, -0.9], roll: -0.5 },
  { at: [0.02, 0.02, -0.7], roll: 0.15 },
  { at: [0.26, -0.5, 0.5], roll: 0.55 },
  { at: [0.56, -0.16, 1.0], roll: 0.2 },
  { at: [0.84, 0.42, 0.1], roll: -0.3 },
  { at: [1.4, 0.8, -0.8], roll: -0.5 },
];

const PORTRAIT = [
  { at: [-1.9, 0.75, 0.5], roll: 0.2 },
  { at: [-0.7, 0.42, 0.8], roll: 0.1 },
  { at: [0.35, 0.3, 0.1], roll: -0.4 },
  { at: [0.8, 0.02, -0.8], roll: -0.6 },
  { at: [0, -0.12, -0.6], roll: 0.1 },
  { at: [-0.7, -0.2, 0.3], roll: 0.5 },
  { at: [0.1, -0.35, 0.9], roll: 0.2 },
  { at: [1.9, -0.26, 0.2], roll: -0.2 },
];

export function getFilmPath({ width, height }) {
  const path = width > height ? LANDSCAPE : PORTRAIT;
  return path.map(({ at: [x, y, z], roll }) => ({
    position: [(x * width) / 2, (y * height) / 2, z],
    roll,
  }));
}
