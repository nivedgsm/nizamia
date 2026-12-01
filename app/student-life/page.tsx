import type { CardItem } from '../shared/Cards';
import PageIntro from '../shared/PageIntro';
import Cards from '../shared/Cards';

export const metadata = { title: "Beyond the Classroom" };

const topics: CardItem[] = [
  ["Sports & physical education", "Building teamwork and confidence.", null, "/images/sports.webp", "sports-physical-education"],
  ["Arts & culture", "Dance, music and creative expression.", null, "/images/arts.webp", "arts-culture"],
  ["Robotics Club", "A dedicated showcase for robotics projects; programme details awaiting school approval.", null, "/images/robotics.webp", "robotics-club"],
  ["Media Club", "A dedicated showcase for student media; programme details awaiting school approval.", null, "/images/media.webp", "media-club"],
  ["Science & innovation", "Explore practical learning and student initiatives.", null, "/images/science.webp", "science-innovation"],
];

export default function StudentLifePage() {
  return (
    <main>
      <PageIntro title="Beyond the Classroom" description="Discover your potential" />
      <section><Cards items={topics} /></section>
    </main>
  );
}
