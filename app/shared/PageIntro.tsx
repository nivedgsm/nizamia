import Link from 'next/link';

export default function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="innerhero">
      <div className="breadcrumb"><Link href="/">Home</Link> / {title}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
