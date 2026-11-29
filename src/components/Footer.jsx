import Icon from './Icon';
import { business, categories } from '../data/menu';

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
            <li><Icon name="truck" size={16} /> Livraison disponible</li>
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
