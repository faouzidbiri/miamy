import Icon from './Icon';
import SectionHeading from './SectionHeading';
import { business } from '../data/menu';

export default function ContactSection() {
  const { contact } = business;
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Commandez en toute simplicité" script="Une envie gourmande ? Miamy est à votre écoute." />
        <div className="contact__grid">
          <a className="contact-card contact-card--wa" href={contact.whatsappUrl} target="_blank" rel="noreferrer" data-reveal>
            <span className="contact-card__icon"><Icon name="whatsapp" size={30} /></span>
            <h3>WhatsApp</h3>
            <p>Écrivez-nous directement pour passer votre commande ou poser vos questions.</p>
            <span className="contact-card__link">+212 600 000 002 <Icon name="arrowRight" size={16} /></span>
          </a>
          <a className="contact-card" href={contact.instagramUrl} target="_blank" rel="noreferrer" data-reveal style={{ '--delay': '80ms' }}>
            <span className="contact-card__icon"><Icon name="instagram" size={28} /></span>
            <h3>Instagram</h3>
            <p>Suivez notre actualité, nos nouveautés et nos inspirations gourmandes.</p>
            <span className="contact-card__link">@{contact.instagramHandle} <Icon name="arrowRight" size={16} /></span>
          </a>
          <div className="contact-card" data-reveal style={{ '--delay': '160ms' }}>
            <span className="contact-card__icon"><Icon name="truck" size={28} /></span>
            <h3>Livraison disponible</h3>
            <p>{contact.delivery}</p>
            <a className="contact-card__link" href="#/menu">Composer ma commande <Icon name="arrowRight" size={16} /></a>
          </div>
        </div>
        <div className="contact__cta" data-reveal>
          <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn--whatsapp btn--lg">
            <Icon name="whatsapp" size={22} /> Nous écrire sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
