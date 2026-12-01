import Heading from './Heading';
import Form from '../form';

export default function Contact() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP;

  return (
    <section className="split contact-section" id="contact">
      <div>
        <Heading tag="Get in touch" title="Come visit our school" />
        <address>Chittikkara Road, Plamoodu, Pothencode, Kerala 695584</address>
        <p><a href="tel:+914712716228">0471 2716228</a></p>
        <p><a href="mailto:npspothencodu@gmail.com">npspothencodu@gmail.com</a></p>
        {whatsapp && <a className="btn gold" href={'https://wa.me/' + whatsapp}>WhatsApp enquiry</a>}
        <iframe
          title="School location"
          loading="lazy"
          src="https://maps.google.com/maps?q=Nizamia%20Public%20School%20Pothencode&output=embed"
        />
      </div>
      <Form />
    </section>
  );
}
