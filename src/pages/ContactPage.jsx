import Icon from '../components/Icon';
import { business } from '../data/menu';
import './ContactPage.css';

const { contact } = business;
const phone = '+' + contact.whatsappNumber;
const phoneLabel = phone.replace(/^(\+212)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4');
const place = 'ISTA NTIC Sidi Youssef Ben Ali, Marrakech';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place) + '&query_place_id=ChIJ24xs09Dvrw0RjabafFoysTU';
const channels = [
  ['whatsapp', 'WhatsApp', 'Commandes et renseignements rapides.', phoneLabel, contact.whatsappUrl],
  ['phone', 'Téléphone', 'Appelez-nous directement pour vos demandes.', phoneLabel, 'tel:' + phone],
  ['instagram', 'Instagram', 'Suivez notre actualité, nos nouveautés et inspirations.', '@' + new URL(contact.instagramUrl).pathname.split('/')[1], contact.instagramUrl],
  ['mail', 'E-mail', 'Questions et demandes particulières.', 'contact@miamy.ma', 'mailto:contact@miamy.ma'],
];
const delivery = [
  ['truck', 'Zones desservies', 'Marrakech et ses environs.'],
  ['coins', 'Frais de livraison', 'À partir de 10 DH, selon votre adresse.'],
  ['clock', 'Délais de livraison', 'Entre 30 et 60 min, selon la commande.'],
  ['card', 'Modes de paiement', 'Espèces à la livraison ou paiement en ligne sur demande.'],
];
const questions = [
  ['Comment passer une commande ?', <>Choisissez vos produits dans <a href="#/menu">notre carte</a>, puis ouvrez votre panier et confirmez votre commande sur WhatsApp.</>],
  ['Quelles sont vos zones de livraison ?', 'Nous livrons à Marrakech et dans ses environs. Envoyez-nous votre adresse pour confirmer la disponibilité et les frais.'],
  ['Quels sont les moyens de paiement acceptés ?', 'Vous pouvez régler en espèces à la livraison. Pour payer en ligne, contactez notre équipe lors de la confirmation.'],
  ['Puis-je commander à l’avance ?', 'Indiquez sur WhatsApp la date et l’heure souhaitées. Notre équipe vous confirmera la disponibilité.'],
  ['Puis-je personnaliser ma commande ?', 'Précisez vos envies dans la note du panier ou écrivez-nous sur WhatsApp pour découvrir les options disponibles.'],
];

function Heading({ eyebrow, title, subtitle }) {
  return <header className="reach-heading"><span className="kicker">{eyebrow}</span><h2>{title}</h2>{subtitle && <p className="script">{subtitle}</p>}</header>;
}

export default function ContactPage() {
  return (
    <div className="reach">
      <section className="reach-hero">
        <img src={import.meta.env.BASE_URL + 'images/contact-cake.jpg'} alt="" />
        <div className="container"><span className="kicker kicker--light">Contact</span><h1>Retrouvez Miamy</h1><p className="script">Suivez · Commandez · Savourez</p></div>
      </section>
      <div className="container reach-body">
        <section>
          <Heading eyebrow="Contactez-nous" title="Miamy est à votre écoute" subtitle="Une question, une envie, une commande ?" />
          <div className="reach-grid">
            {channels.map(([icon, title, text, label, url]) => (
              <a className="reach-channel" key={title} href={url} target={url.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
                <span className={'reach-icon reach-icon--' + icon}><Icon name={icon} size={24} /></span>
                <h3>{title}</h3><p>{text}</p><strong>{label} <Icon name="arrowRight" size={15} /></strong>
              </a>
            ))}
          </div>
        </section>
        <section className="reach-location">
          <div><span className="kicker">Où nous trouver ?</span><h2>Retrouvez Miamy</h2>
            <p><Icon name="mapPin" /><span><b>Adresse</b>{place}</span></p>
            <p><Icon name="clock" /><span><b>Nos horaires</b>Tous les jours de 08h à 22h</span></p>
            <a className="btn btn--dark" href={mapUrl} target="_blank" rel="noreferrer"><Icon name="mapPin" size={17} /> Voir sur Google Maps <Icon name="arrowRight" size={16} /></a>
          </div>
          <iframe title="Carte de l’ISTA NTIC Sidi Youssef Ben Ali à Marrakech" src={'https://maps.google.com/maps?hl=fr&z=16&output=embed&q=' + encodeURIComponent(place)} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        </section>
        <section>
          <Heading eyebrow="Livraison" title="Vos gourmandises jusqu’à chez vous" />
          <div className="reach-grid">{delivery.map(([icon, title, text]) => <article className="reach-delivery" key={title}><span><Icon name={icon} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </section>
        <section className="reach-faq">
          <Heading eyebrow="Questions fréquentes" title="Vous vous demandez ?" />
          <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" size={18} /></summary><p>{answer}</p></details>)}</div>
        </section>
        <section className="reach-invite">
          <img src={import.meta.env.BASE_URL + 'images/about-platter.jpg'} alt="" loading="lazy" />
          <div><span className="kicker kicker--light">Toujours à votre écoute</span><h2>Une question ou une commande&#8239;?</h2><p>Écrivez-nous sur WhatsApp et recevez une réponse rapide.</p>
            <a className="btn btn--whatsapp" href={contact.whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> Nous écrire sur WhatsApp <Icon name="arrowRight" size={16} /></a>
          </div>
        </section>
      </div>
    </div>
  );
}
