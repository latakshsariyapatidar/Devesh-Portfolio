uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform float uFromAspect;
uniform float uToAspect;
uniform float uAspect;
uniform float uMix;
uniform float uKind;
varying vec2 vUv;

vec3 from(vec2 uv) { return texture2D(uFrom, coverUv(uv, uAspect, uFromAspect)).rgb; }
vec3 to(vec2 uv) { return texture2D(uTo, coverUv(uv, uAspect, uToAspect)).rgb; }

// Both shots ride one long horizontal pan, smeared by its speed.
vec3 whip(vec2 uv, float k) {
  float eased = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
  float speed = sin(k * 3.14159);
  float jitter = hash21(gl_FragCoord.xy);
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 14; i++) {
    float x = uv.x + eased + ((float(i) + jitter) / 14.0 - 0.5) * speed * 0.42;
    sum += x < 1.0 ? from(vec2(abs(x), uv.y)) : to(vec2(1.0 - abs(2.0 - x), uv.y));
  }
  return sum / 14.0;
}

vec3 wipe(vec2 uv, float k) {
  float edge = uv.x + (uv.y - 0.5) * 0.24 - mix(-0.14, 1.14, k);
  vec3 picture = mix(to(uv), from(uv), step(0.0, edge));
  return mix(picture, vec3(1.0, 0.353, 0.122), step(abs(edge), 0.006));
}

vec3 iris(vec2 uv, float k) {
  float radius = length((uv - vec2(0.5, 0.58)) * vec2(uAspect, 1.0));
  return mix(from(uv), to(uv), step(radius, k * k * max(uAspect, 1.0) * 0.95));
}

// The brightest parts of the next shot burn through first.
vec3 luma(vec2 uv, float k) {
  vec3 next = to(uv);
  float light = dot(next, vec3(0.299, 0.587, 0.114)) + noise(uv * 5.0) * 0.12;
  return mix(from(uv), next, smoothstep(1.0 - k * 1.25, 1.25 - k * 1.25, light));
}

vec3 joinShots(vec2 uv, float k) {
  vec3 color;
  if (uKind < 0.5) color = mix(from(uv), to(uv), step(0.5, k));
  else if (uKind < 1.5) color = mix(from(uv), to(uv), smoothstep(0.0, 1.0, k));
  else if (uKind < 2.5) color = whip(uv, k);
  else if (uKind < 3.5) color = wipe(uv, k);
  else if (uKind < 4.5) color = iris(uv, k);
  else color = luma(uv, k);
  return color;
}

void main() {
  vec3 color = uMix <= 0.0 ? from(vUv) : joinShots(vUv, uMix);
  gl_FragColor = vec4(color, 1.0);
}
