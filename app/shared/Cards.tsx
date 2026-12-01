import Link from 'next/link';

export type CardItem = [title: string, body: string, href?: string | null, image?: string | null, id?: string];

export default function Cards({ items }: { items: CardItem[] }) {
  return (
    <div className="cards">
      {items.map(([title, body, href, image, id], index) => (
        <article key={id || href || title + '-' + index} id={id}>
          {image && <img className="cardimage" src={image} alt="" loading="lazy" />}
          <div className="cardbody">
            <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
            {body && <p>{body}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
