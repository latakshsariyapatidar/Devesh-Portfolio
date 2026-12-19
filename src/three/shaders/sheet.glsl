/** Reads one cell of a contact sheet, counted from the top left. uv is 0..1 inside the cell. */
vec3 readCell(sampler2D sheet, vec2 grid, float cell, vec2 uv) {
  cell = floor(cell + 0.5);
  vec2 tile = vec2(mod(cell, grid.x), grid.y - 1.0 - floor(cell / grid.x));
  return texture2D(sheet, (tile + clamp(uv, 0.006, 0.994)) / grid).rgb;
}
