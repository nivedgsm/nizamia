import PageIntro from '../shared/PageIntro';
import News from '../shared/News';
import { content } from '../../lib/content';

export const metadata = { title: "News & Events" };
export const dynamic = 'force-dynamic';

export default async function NewsPage() {
  const { news } = await content();

  return (
    <main>
      <PageIntro title="News & Events" description="Moments that matter" />
      <section><News items={news} /></section>
    </main>
  );
}
