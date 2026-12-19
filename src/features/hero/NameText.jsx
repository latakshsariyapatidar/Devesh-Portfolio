import { Text } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useState } from 'react';
import { site } from '@/content/site.js';

const FONT = '/fonts/anybody-condensed-black.ttf';
const INK = '#0e1211';
const REFERENCE_SIZE = 1;
/** Pixels the menu and the intro need above and below the name on tall screens. */
const PORTRAIT_INSET = { top: 60, bottom: 165 };

/** The band the visible letters may fill, as shares of the stage: height and centre above the middle. */
function getBand({ height }, isPortrait) {
  if (!isPortrait) return { height: 0.71, center: 0.05 };
  const { top, bottom } = PORTRAIT_INSET;
  return { height: 1 - (top + bottom) / height, center: (bottom - top) / 2 / height };
}

/** Splits the name over two lines on narrow screens so it can stay enormous. */
function getLines(name, isPortrait) {
  const text = name.toUpperCase();
  if (!isPortrait) return text;
  const middle = Math.ceil(text.length / 2);
  return `${text.slice(0, middle)}\n${text.slice(middle)}`;
}

export default function NameText() {
  const viewport = useThree((state) => state.viewport);
  const size = useThree((state) => state.size);
  const [bounds, setBounds] = useState(null);
  const isPortrait = viewport.height > viewport.width;
  const band = getBand(size, isPortrait);

  const fit = bounds ? (viewport.width * 0.955) / bounds.width : 0;
  // Wide screens stretch the letters to fill the band, tall ones only ever squeeze them into it.
  const maxStretch = isPortrait ? 1 : 1.25;
  const stretchY = bounds ? Math.min((viewport.height * band.height) / (bounds.height * fit), maxStretch) : 1;

  return (
    <Text
      key={isPortrait}
      font={FONT}
      fontSize={REFERENCE_SIZE}
      color={INK}
      anchorX="center"
      anchorY="middle"
      textAlign="center"
      lineHeight={0.82}
      letterSpacing={-0.01}
      sdfGlyphSize={128}
      scale={[fit, fit * stretchY, 1]}
      // Placed by its visible letters, not its line box, so it clears the menu.
      position-y={viewport.height * band.center - (bounds?.middle ?? 0) * fit * stretchY}
      onSync={({ textRenderInfo }) => {
        const [minX, minY, maxX, maxY] = textRenderInfo.visibleBounds;
        setBounds({ width: maxX - minX, height: maxY - minY, middle: (minY + maxY) / 2 });
      }}
    >
      {getLines(site.name, isPortrait)}
    </Text>
  );
}
