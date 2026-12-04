import Icon from './Icon';
import { business, categories } from '../data/menu';

const schoolMapUrl = 'https://www.google.com/maps/search/?api=1&query=ISTA+NTIC+Sidi+Youssef+Ben+Ali+Marrakech&query_place_id=ChIJ24xs09Dvrw0RjabafFoysTU';

export default function Footer() {
  const { contact } = business;
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
         <img
  src={`${import.meta.env.BASE_URL}images/logo.webp`}
  alt="Miamy Sucré & Salé"
  className="footer__logo"
/>
          <p className="script footer__script">Miamy, bien plus qu’une pause gourmande</p>
          <div className="footer__socials">
            <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
            <a href={contact.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" /></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
          </div>
        </div>
        <div>
          <h4>Notre carte</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.id}><a href={`#/menu?cat=${c.id}`}>{c.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            <li><a href="#/">Accueil</a></li>
            <li><a href="#/menu">Menu</a></li>
            <li><a href="#/a-propos">À propos</a></li>
            <li><a href="#/panier">Mon panier</a></li>
            <li><a href="#/contact">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4>Commander</h4>
          <ul className="footer__contact">
            <li><Icon name="whatsapp" size={16} /> <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li><Icon name="instagram" size={16} /> <a href={contact.instagramUrl} target="_blank" rel="noreferrer">@{contact.instagramHandle}</a></li>
            <li>
              <a className="footer__contact-item" href={schoolMapUrl} target="_blank" rel="noreferrer">
                <Icon name="mapPin" size={16} /> Localisation
              </a>
            </li>
            <li><span className="footer__contact-item"><Icon name="mail" size={16} /> E-mail</span></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Miamy · Sucré & Salé</span>
          <span className="footer__motto">Suivez · Commandez · Savourez</span>
        </div>
      </div>
    </footer>
  );
}
