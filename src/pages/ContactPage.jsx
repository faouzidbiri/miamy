import ContactSection from '../components/ContactSection';
import { useReveal } from '../hooks/useReveal';

export default function ContactPage() {
  useReveal([]);
  return (
    <div className="contact-page">
      <section className="page-hero page-hero--compact">
        <div className="page-hero__bg" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/order-bg.webp")` }} />
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Contact</span>
          <h1>Retrouvez Miamy</h1>
          <p className="script">Suivez · Commandez · Savourez</p>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
