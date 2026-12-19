import { CanvasTexture, NoColorSpace } from 'three';

const WIDTH = 2048;
const HEIGHT = 32;
const FRAMES = 4;

/** The maker's print that runs along the edge of film stock, four frames long. */
export function createEdgePrint(name) {
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT });
  const context = canvas.getContext('2d');
  context.fillStyle = '#000';
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.fillStyle = '#fff';
  context.font = `700 ${HEIGHT - 3}px "Hanken Grotesk Variable", sans-serif`;
  context.textBaseline = 'middle';

  for (let frame = 0; frame < FRAMES; frame += 1) {
    const x = (frame * WIDTH) / FRAMES;
    const label = frame % 2 ? 'SAFETY FILM' : name.toUpperCase();
    context.fillText(`${label}   ${21 + frame}`, x + 24, HEIGHT / 2);
    context.fillText(`▸ ${21 + frame}A`, x + 330, HEIGHT / 2);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = NoColorSpace;
  return texture;
}
