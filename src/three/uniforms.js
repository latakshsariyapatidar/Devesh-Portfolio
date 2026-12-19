/** { uMix: 0 } -> { uMix: { value: 0 } } */
export const createUniforms = (values) =>
  Object.fromEntries(Object.entries(values).map(([name, value]) => [name, { value }]));

/** Writes plain values into a material's live uniforms. */
export const setUniforms = (material, values) =>
  Object.entries(values).forEach(([name, value]) => {
    material.uniforms[name].value = value;
  });
