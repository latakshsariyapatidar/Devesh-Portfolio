uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;

void main() {
  vUv = uv;
  vec3 p = position;
  p += normal * sin(uv.x * 0.55 - uTime * 0.7) * 0.05;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalMatrix * normal;
  vView = -view.xyz;
  gl_Position = projectionMatrix * view;
}
