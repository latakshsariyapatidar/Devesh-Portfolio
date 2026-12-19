/** Colour negative: inverted, then printed through the orange mask of C-41 stock. */
vec3 toNegative(vec3 c) {
  vec3 inv = 1.0 - clamp(c, 0.0, 1.0);
  inv = inv * inv * (3.0 - 2.0 * inv);
  return vec3(0.10, 0.03, 0.05) + inv * vec3(0.92, 0.42, 0.17) + vec3(0.0, 0.02, 0.16) * (1.0 - inv.r);
}

/** Texture coordinates that fill a frame without stretching, like object-fit: cover. */
vec2 coverUv(vec2 uv, float frameAspect, float mapAspect) {
  vec2 ratio = vec2(min(frameAspect / mapAspect, 1.0), min(mapAspect / frameAspect, 1.0));
  return (uv - 0.5) * ratio + 0.5;
}

float roundedBox(vec2 p, vec2 halfSize, float r) {
  vec2 q = abs(p) - halfSize + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

/** Negative inside a perforation. along counts perforations, across is 0..1 over the stock. */
float perforation(float along, float across) {
  vec2 p = vec2((fract(along) - 0.5) * 0.125, abs(across - 0.5) - 0.425);
  return roundedBox(p, vec2(0.034, 0.031), 0.012);
}
