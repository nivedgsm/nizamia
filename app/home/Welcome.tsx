import Link from 'next/link';
import { Heading } from '../components';

export default function Welcome() {
  return (
    <section className="home-welcome split">
      <Heading tag="Welcome to Nizamia" title="A school for a brighter tomorrow" />
      <div>
        <p>Founded to provide quality education, Nizamia brings together academic learning, character and discipline in a supportive environment.</p>
        <Link className="textlink" href="/about">Discover our story</Link>
      </div>
    </section>
  );
}
