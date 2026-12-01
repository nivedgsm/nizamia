import type { CardItem } from '../shared/Cards';
import PageIntro from '../shared/PageIntro';
import Cards from '../shared/Cards';
import { content } from '../../lib/content';

export const metadata = { title: "Campus & Facilities" };
export const dynamic = 'force-dynamic';

const topics: CardItem[] = [
  ["Smart classrooms", "Technology-supported learning spaces.", null, "/images/classroom.webp", "smart-classrooms"],
  ["Science laboratories", "Practical learning and exploration.", null, "/images/science.webp", "science-laboratories"],
  ["Computer lab", "Developing digital literacy.", null, null, "computer-lab"],
  ["Library", "A space for reading and discovery.", null, "/images/library.webp", "library"],
  ["Playground", "Physical education and outdoor activities.", null, "/images/sports.webp", "playground"],
  ["Transport & safety", "Contact the school for current transport and safety information.", null, null, "transport-safety"],
];

export default async function CampusPage() {
  const { gallery } = await content();

  return (
    <main>
      <PageIntro title="Campus & Facilities" description="Spaces to discover and grow" />
      <section><Cards items={topics} /></section>
      <section>
        <h2>Campus gallery</h2>
        <Cards items={gallery.map(({ title, image }) => [title, '', null, image])} />
      </section>
    </main>
  );
}
