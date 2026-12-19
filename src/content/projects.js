/**
 * Every film and reel on the site, in the order they appear.
 *
 * slug:       also names the media files built by `npm run media`, see scripts/media/config.js
 * format:     'horizontal' films play in Work, 'vertical' ones in Reels
 * runtime:    seconds
 * transition: how a film arrives in Work: cut | dissolve | whip | wipe | iris | luma
 */
const entries = [
  {
    slug: 'burnt-polaroid',
    title: 'Burnt Polaroid',
    kind: 'Animated short',
    year: 2026,
    format: 'horizontal',
    runtime: 34,
    summary: 'A goodbye on a metro platform, and every memory that has to burn after it.',
    notes: [
      'Illustrated scenes moved in depth, so the camera can pull out of a carriage, cross a platform and climb through the clouds.',
      'The memories run backwards from the goodbye. They end in the photo that catches fire.',
    ],
  },
  {
    slug: 'red-eye',
    title: 'Red Eye',
    kind: 'Visual effects',
    year: 2026,
    format: 'horizontal',
    runtime: 12,
    transition: 'luma',
    summary: 'An eye opens, and something is wrong with it.',
    notes: [
      'The iris turns red while veins spread under the skin, all of it locked to one close-up that never cuts.',
    ],
  },
  {
    slug: 'bairan',
    title: 'Bairan',
    kind: 'Animated short',
    year: 2026,
    format: 'horizontal',
    runtime: 43,
    transition: 'iris',
    summary: 'An anklet, a string of photos and a girl made of light. What stays when someone leaves.',
    notes: [
      'Illustrated scenes built in layers: photos swing in on strings in front of a crying face, and fireworks open over a city.',
      'It ends on a touch. She breaks into particles, and a real eye tears through the drawing.',
    ],
  },
  {
    slug: 'paper-trail',
    title: 'Paper Trail',
    kind: 'Documentary style',
    year: 2025,
    format: 'horizontal',
    runtime: 15,
    transition: 'whip',
    summary: 'Old newsprint, a burn-through and two fistfuls of dollars.',
    notes: [
      'A study of the collage look documentaries use: layered paper, shallow focus, and a title that lives inside the scene.',
      'The newspaper burns away to reveal the next shot, and a whip pan carries it into the money.',
    ],
  },
  {
    slug: 'her-presence',
    title: 'Her Presence',
    kind: 'Motion graphics',
    year: 2026,
    format: 'horizontal',
    runtime: 29,
    transition: 'dissolve',
    summary: 'Durga in seven lines, each one bringing a little more of her out of the dark.',
    notes: [
      'Every line gets its own image: the lion for courage, the trident for what holds you back, the sword for doubt.',
      'The type fades up with the light, so the words and the picture arrive together.',
    ],
  },
  {
    slug: 'cold-start',
    title: 'Cold Start',
    kind: 'Music edit',
    year: 2026,
    format: 'horizontal',
    runtime: 14,
    transition: 'wipe',
    summary: 'A voice in the dark, then three motorcycles and their headlights.',
    notes: [
      'The lyrics land one word at a time, small against the black.',
      'Headlights, indicators and exposure flash like stage lights, so parked bikes never look parked.',
    ],
  },
  {
    slug: 'respect-the-process',
    title: 'Respect the Process',
    kind: 'Motion graphics',
    year: 2026,
    format: 'vertical',
    runtime: 19,
    summary: 'Everyone wants fast results. A rocket, a staircase and a chess king argue otherwise.',
    notes: ['Every line of the script gets its own object, and the type reacts to it: behind it, around it, knocked over by it.'],
  },
  {
    slug: 'still-lonely',
    title: 'Still Lonely',
    kind: 'Podcast edit',
    year: 2026,
    format: 'vertical',
    runtime: 19,
    summary: 'A podcast confession, cut against the film scenes it sounds like.',
    notes: ['Captions land word by word with the voice. The one word that hurts is set in script.'],
  },
  {
    slug: 'whats-new',
    title: 'What’s New',
    kind: 'Product reel',
    year: 2025,
    format: 'vertical',
    runtime: 10,
    summary: 'A phone launch in ten seconds, one colour at a time.',
    notes: ['A self-made concept. The title changes colour with the phone in front of it.'],
  },
  {
    slug: 'always-red',
    title: 'Always Red?',
    kind: 'Explainer',
    year: 2025,
    format: 'vertical',
    runtime: 24,
    summary: 'The history of a very famous bottle, told on torn paper in Hindi.',
    notes: ['The whole story stays inside one strip of torn paper, so the eye never has to look for the next fact.'],
  },
  {
    slug: 'no-audience',
    title: 'No Audience',
    kind: 'Motion graphics',
    year: 2025,
    format: 'vertical',
    runtime: 10,
    summary: 'Why good content goes nowhere, in under ten seconds.',
    notes: ['The background flips between white and black with every thought, so each line starts fresh.'],
  },
];

export const projects = entries.map((entry) => ({ transition: 'cut', ...entry }));
export const films = projects.filter(({ format }) => format === 'horizontal');
export const reels = projects.filter(({ format }) => format === 'vertical');
