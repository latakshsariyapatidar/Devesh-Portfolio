uniform sampler2D uSheet;
uniform vec2 uGrid;
uniform sampler2D uEdge;
uniform float uTravel;
uniform float uTime;
uniform vec3 uLoupe; // x, y, radius in device pixels
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;

const float FRAMES_PER_TAKE = 5.0;
const vec2 FRAME_MARGIN = vec2(0.035, 0.175);

void main() {
  vec2 fromLoupe = gl_FragCoord.xy - uLoupe.xy;
  float inLoupe = smoothstep(uLoupe.z, uLoupe.z - 1.5, length(fromLoupe));

  // Magnify by stepping back toward the centre of the loupe in texture space.
  vec2 uv = vUv;
  vec2 pull = -(dFdx(vUv) * fromLoupe.x + dFdy(vUv) * fromLoupe.y) * 0.16;
  uv += pull * inLoupe;

  float along = uv.x * 0.94 + uTravel;
  float frame = floor(along);
  vec2 cell = vec2(fract(along), uv.y);

  // Eight perforations per frame on both edges.
  if (perforation(along * 8.0, cell.y) < 0.0) discard;

  vec2 inner = (cell - FRAME_MARGIN) / (1.0 - 2.0 * FRAME_MARGIN);
  vec2 edge = abs(cell - 0.5) - (0.5 - FRAME_MARGIN);
  float inFrame = smoothstep(0.004, -0.002, max(edge.x, edge.y));

  vec3 picture = readCell(uSheet, uGrid, mod(frame, uGrid.x * uGrid.y), inner);
  vec3 negative = toNegative(picture);
  vec3 base = toNegative(vec3(0.0));

  vec3 color = mix(base, negative, inFrame);

  // Edge print, exposed onto the stock between the perforations and the rim.
  float rim = cell.y > 0.5 ? (cell.y - 0.965) / 0.032 : (cell.y - 0.003) / 0.032;
  if (rim > 0.0 && rim < 1.0) {
    float ink = texture2D(uEdge, vec2(fract(along * 0.25), rim)).r;
    color = mix(color, vec3(0.30, 0.04, 0.02), ink);
  }

  vec3 positive = mix(vec3(0.055, 0.07, 0.066), picture, inFrame);
  color = mix(color, positive, inLoupe);

  // A taped splice wherever one take meets the next.
  float join = mod(along + 0.5, FRAMES_PER_TAKE) - 0.5;
  float slant = join + (cell.y - 0.5) * 0.09;
  color = mix(color, color * 0.72 + 0.28, smoothstep(0.075, 0.070, abs(slant)) * 0.75);
  color *= 1.0 - 0.85 * smoothstep(0.0045, 0.0015, abs(slant));

  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 v = normalize(vView);
  float facing = abs(dot(n, v));
  float sheen = pow(max(dot(reflect(-v, n), normalize(vec3(0.25, 0.9, 0.45))), 0.0), 18.0);
  color *= mix(0.62, 1.04, smoothstep(0.0, 0.75, facing));
  color *= gl_FrontFacing ? 1.0 : 0.82;
  color += sheen * 0.45;
  color += grain(gl_FragCoord.xy, uTime) * 0.05 * inFrame;

  gl_FragColor = vec4(color, 1.0);
}
