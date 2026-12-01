import type { ReactNode } from 'react';

export default function Heading({ tag, title, children }: { tag: string; title: string; children?: ReactNode }) {
  return (
    <div className="heading">
      <span className="eyebrow">{tag}</span>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
