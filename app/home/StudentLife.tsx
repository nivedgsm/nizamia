import type { CardItem } from '../shared/Cards';
import { Heading, Cards } from '../components';

const activities: CardItem[] = [
  ['Robotics Club', 'A showcase for innovation and problem solving.', '/student-life#robotics-club', '/images/robotics.webp'],
  ['Media Club', 'A space for creativity and storytelling.', '/student-life#media-club', '/images/media.webp'],
  ['Arts & culture', 'Celebrating student talent and community.', '/student-life#arts-culture', '/images/arts.webp'],
];

export default function StudentLife() {
  return (
    <section className="dark">
      <Heading tag="Student life" title="Beyond the classroom" />
      <Cards items={activities} />
    </section>
  );
}
