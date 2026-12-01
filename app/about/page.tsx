import type { CardItem } from '../shared/Cards';
import PageIntro from '../shared/PageIntro';
import Cards from '../shared/Cards';

export const metadata = { title: "About Nizamia" };

const topics: CardItem[] = [
  ["Our story", "Established in the 1999–2000 academic year, Nizamia Public School was founded to provide quality education and nurture character and discipline.", null, null, "our-story"],
  ["Vision & mission", "Learning with values, curiosity and responsibility.", null, null, "vision-mission"],
  ["Leadership", "Meet the people behind our learning community. Leadership message to be supplied by the school.", null, null, "leadership"],
];

export default function AboutPage() {
  return (
    <main>
      <PageIntro title="About Nizamia" description="A school for a brighter tomorrow" />
      <section><Cards items={topics} /></section>
    </main>
  );
}
