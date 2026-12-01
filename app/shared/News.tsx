import Cards from './Cards';
import type { NewsItem } from '../../lib/content';

export default function News({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return <p>There are no school updates to show yet.</p>;

  return (
    <Cards items={items.map(({ title, date, id, image }) => [
      title,
      date,
      '/news/' + id,
      image,
    ])} />
  );
}
