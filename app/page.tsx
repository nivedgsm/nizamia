import { content } from '../lib/content';
import { Contact } from './components';
import Hero from './home/Hero';
import Highlights from './home/Highlights';
import Welcome from './home/Welcome';
import Academics from './home/Academics';
import StudentLife from './home/StudentLife';
import SchoolNews from './home/SchoolNews';
import Admissions from './home/Admissions';
import './home/home.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { news, admission } = await content();

  return (
    <main className="home">
      <Hero />
      <Highlights />
      <Welcome />
      <Academics />
      <StudentLife />
      <SchoolNews items={news} />
      <Admissions title={admission} />
      <Contact />
    </main>
  );
}
