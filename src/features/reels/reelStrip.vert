uniform float uTime;
uniform float uPhase;
uniform float uTop;
varying vec2 vLocal;
varying vec3 vNormalView;

// The strip hangs from above the screen, so it swings more the further down it goes.
vec3 hang(vec3 p) {
  float drop = (uTop - p.y) / uTop;
  p.x += sin(uTime * 0.8 + uPhase + p.y * 0.7) * 0.018 * drop;
  p.z += sin(uTime * 1.1 + uPhase - p.y * 1.5) * 0.07 * drop;
  float tail = max(-p.y - 0.55, 0.0);
  p.z += tail * tail * 0.9;
  return p;
}

void main() {
  vLocal = position.xy;
  vec3 here = hang(position);
  vec3 below = hang(position - vec3(0.0, 0.01, 0.0));
  vec3 slope = normalize(here - below);
  vNormalView = normalMatrix * normalize(vec3(0.0, -slope.z, slope.y));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(here, 1.0);
}
