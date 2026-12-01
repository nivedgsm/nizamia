import type { CardItem } from '../shared/Cards';
import PageIntro from '../shared/PageIntro';
import Cards from '../shared/Cards';
import Form from '../form';
import { content } from '../../lib/content';

export const metadata = { title: "Admissions" };
export const dynamic = 'force-dynamic';

const topics: CardItem[] = [
  ["How to apply", "Send an enquiry, speak with the admissions team and confirm the application process.", null, null, "how-to-apply"],
  ["Eligibility & documents", "Please request current age criteria, available classes and document requirements from the school.", null, null, "eligibility-documents"],
  ["Frequently asked questions", "Contact admissions for current fees, dates and availability.", null, null, "frequently-asked-questions"],
];

export default async function AdmissionsPage() {
  const { admission } = await content();

  return (
    <main>
      <PageIntro title="Admissions" description="Your journey starts here" />
      <section><Cards items={topics} /></section>
      <section className="split">
        <div>
          <h2>{admission}</h2>
          <p>Ask the school about current availability and admission requirements.</p>
        </div>
        <Form />
      </section>
    </main>
  );
}
