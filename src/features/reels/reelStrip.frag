uniform sampler2D uMap;
uniform float uPitch;
uniform float uRoll;
uniform float uTail;
uniform float uHaze;
varying vec2 vLocal;
varying vec3 vNormalView;

const float MARGIN = 0.12;
const float PERFORATIONS = 11.0;

void main() {
  float across = vLocal.x + 0.5;
  if (vLocal.y < -uTail + across * 0.2) discard;

  float along = vLocal.y / uPitch + 0.5 - uRoll;
  if (perforation(along * PERFORATIONS, across) < 0.0) discard;

  // A 9:16 picture between the perforations.
  float width = 1.0 - 2.0 * MARGIN;
  float height = width * 16.0 / 9.0 / uPitch;
  vec2 uv = vec2((across - MARGIN) / width, (fract(along) - 0.5) / height + 0.5);
  float inFrame = step(0.0, min(uv.x, uv.y)) * step(max(uv.x, uv.y), 1.0);

  vec3 picture = texture2D(uMap, clamp(uv, 0.002, 0.998)).rgb;
  vec3 base = toNegative(vec3(0.0));

  // Only the stretch in the gate is developed. The rest of the strip stays a negative.
  float inGate = step(abs(vLocal.y), uPitch * 0.5);
  vec3 color = mix(base, mix(toNegative(picture), picture, inGate), inFrame);

  float light = mix(0.7, 1.0, smoothstep(0.2, 0.95, abs(normalize(vNormalView).z)));
  color *= mix(light, 1.0, inGate * inFrame);
  color = mix(color, vec3(0.902, 0.925, 0.922), uHaze);
  gl_FragColor = vec4(color, 1.0);
}
