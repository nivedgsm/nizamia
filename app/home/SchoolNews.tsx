import Link from 'next/link';
import { Heading, News } from '../components';

import type { NewsItem } from '../../lib/content';

export default function SchoolNews({ items }: { items: NewsItem[] }) {
  return (
    <section>
      <Heading tag="School life" title="News, events & milestones" />
      <News items={items.slice(0, 3)} />
      <Link className="textlink" href="/news">View all updates</Link>
    </section>
  );
}
