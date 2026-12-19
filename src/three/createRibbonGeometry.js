import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Vector3 } from 'three';

/**
 * Sweeps a flat band along a curve.
 * points: [{ position: [x, y, z], roll }] with roll in radians around the direction of travel.
 * uv.x runs along the band in multiples of its width, so a square stays a square.
 */
export function createRibbonGeometry(points, width, segments = 500) {
  const curve = new CatmullRomCurve3(
    points.map(({ position }) => new Vector3(...position)),
    false,
    'centripetal',
  );
  const rolls = points.map(({ roll = 0 }) => roll);
  const length = curve.getLength();

  const count = segments + 1;
  const positions = new Float32Array(count * 2 * 3);
  const normals = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const indices = [];

  const up = new Vector3(0, 1, 0);
  const across = new Vector3();
  const normal = new Vector3();
  const vertex = new Vector3();

  for (let i = 0; i < count; i += 1) {
    const u = i / segments;
    const t = curve.getUtoTmapping(u);
    const center = curve.getPoint(t);
    const tangent = curve.getTangent(t);

    const slot = Math.min(t * (rolls.length - 1), rolls.length - 1.0001);
    const index = Math.floor(slot);
    const blend = slot - index;
    const eased = blend * blend * (3 - 2 * blend);
    const roll = rolls[index] + (rolls[index + 1] - rolls[index]) * eased;

    across.copy(up).addScaledVector(tangent, -up.dot(tangent)).normalize();
    across.applyAxisAngle(tangent, roll);
    normal.crossVectors(tangent, across).normalize();

    for (let side = 0; side < 2; side += 1) {
      const at = i * 2 + side;
      vertex.copy(center).addScaledVector(across, (side - 0.5) * width);
      vertex.toArray(positions, at * 3);
      normal.toArray(normals, at * 3);
      uvs.set([(u * length) / width, side], at * 2);
    }

    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}
