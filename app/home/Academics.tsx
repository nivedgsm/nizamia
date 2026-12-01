import type { CardItem } from '../shared/Cards';
import { Heading, Cards } from '../components';

const programmes: CardItem[] = [
  ['Early learning', 'Curiosity and discovery at Nizamia Kids.', '/academics#nizamia-kids', '/images/early-learning.webp'],
  ['Academic journey', 'Developing knowledge and confidence.', '/academics#learning-approach', '/images/classroom.webp'],
  ['Campus & facilities', 'Explore our learning spaces.', '/campus', '/images/library.webp'],
];

export default function Academics() {
  return (
    <section className="soft">
      <Heading tag="Academics" title="Learning with purpose" />
      <Cards items={programmes} />
    </section>
  );
}
