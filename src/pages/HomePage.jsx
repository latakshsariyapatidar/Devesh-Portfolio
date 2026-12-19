import { films } from '@/content/projects.js';
import Hero from '@/features/hero/Hero.jsx';
import Kinds from '@/features/kinds/Kinds.jsx';
import Reels from '@/features/reels/Reels.jsx';
import Trim from '@/features/trim/Trim.jsx';
import Screening from '@/features/work/Screening.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trim />
      <Screening projects={films} />
      <Reels />
      <Kinds />
    </>
  );
}
