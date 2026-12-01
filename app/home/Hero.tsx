import Link from 'next/link';
import Image from 'next/image';
import schoolJourney from '../../public/images/school-journey.webp';

export default function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-content">
        <span className="eyebrow">Nizamia Public School · Pothancode</span>
        <h1 id="home-title">Where learning, values and <em>every child</em> matter.</h1>
        <p>A welcoming school community where knowledge, character and curiosity grow together.</p>
        <div className="actions">
          <Link className="btn gold" href="/admissions#enquiry">Enquire for admission</Link>
          <Link className="btn outline" href="/about">Explore our school</Link>
        </div>
      </div>
      <div className="home-hero-photo">
        <Image src={schoolJourney} alt="Illustration of students walking along a tree-lined path" fill sizes="(max-width: 760px) 100vw, 50vw" priority />
      </div>
    </section>
  );
}
