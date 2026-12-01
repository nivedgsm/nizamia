import type { CardItem } from '../shared/Cards';
import PageIntro from '../shared/PageIntro';
import Cards from '../shared/Cards';

export const metadata = { title: "Academics" };

const topics: CardItem[] = [
  ["Learning approach", "Encouraging curiosity, observation and active participation.", null, "/images/classroom.webp", "learning-approach"],
  ["Nizamia Kids", "A nurturing, child-centred learning environment.", null, "/images/early-learning.webp", "nizamia-kids"],
  ["Curriculum & progression", "Contact the school for current class structure, curriculum and faculty details.", null, "/images/library.webp", "curriculum-progression"],
];

export default function AcademicsPage() {
  return (
    <main>
      <PageIntro title="Academics" description="Learning for life" />
      <section><Cards items={topics} /></section>
    </main>
  );
}
