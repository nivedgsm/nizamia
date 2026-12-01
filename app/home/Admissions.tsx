import Link from 'next/link';

export default function Admissions({ title }: { title: string }) {
  return (
    <section className="admissionband">
      <div>
        <span className="eyebrow">Admissions</span>
        <h2>{title}</h2>
        <p>Take the first step towards your child’s learning journey.</p>
      </div>
      <Link className="btn gold" href="/admissions#enquiry">Get in touch</Link>
    </section>
  );
}
