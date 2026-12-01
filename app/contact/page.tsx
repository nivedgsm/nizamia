import PageIntro from '../shared/PageIntro';
import Contact from '../shared/Contact';

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <main>
      <PageIntro title="Contact Us" description="We would love to hear from you" />
      <Contact />
    </main>
  );
}
