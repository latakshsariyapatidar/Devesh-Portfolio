import film from '../shaders/film.glsl?raw';
import vertexShader from '../shaders/fullscreen.vert?raw';
import noise from '../shaders/noise.glsl?raw';

/** Covers the canvas with a fragment shader that can use the noise and film helpers. */
export default function FullscreenQuad({ ref, uniforms, fragmentShader }) {
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={ref}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={[noise, film, fragmentShader].join('\n')}
        depthTest={false}
      />
    </mesh>
  );
}
