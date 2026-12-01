const highlights = ['Since 1999–2000', 'Values-led education', 'Practical learning', 'Beyond academics'];

export default function Highlights() {
  return (
    <ul className="home-highlights" aria-label="School highlights">
      {highlights.map((label) => <li key={label}>{label}</li>)}
    </ul>
  );
}
