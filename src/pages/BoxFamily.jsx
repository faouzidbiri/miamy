import './BoxFamily.css';

const base = import.meta.env.BASE_URL;

const contents = [
  { number: '02', title: 'Pizzas individuelles', text: 'Deux pizzas gourmandes à partager.' },
  { number: '02', title: 'Sandwiches ou wraps', text: 'Choisissez votre préférence pour la partie salée.' },
  { number: '04', title: 'Desserts maison', text: 'Quatre douceurs pour terminer sur une note sucrée.' },
  { number: '04', title: 'Jus frais ou sodas', text: 'Quatre boissons pour accompagner votre repas.' },
];

const whatsappUrl = () => {
  const message = 'Bonjour Miamy 👋 Je souhaite commander la Box Family au prix promotionnel de 199 DH. Merci !';
  return `https://wa.me/212770465016?text=${encodeURIComponent(message)}`;
};

export default function BoxFamily() {
  return (
    <div className="bf-page">
      <div className="bf-promo-bar">OFFRE SPÉCIALE MIAMY <span>•</span> BOX FAMILY À 199 DH</div>

      <section className="bf-hero">
        <div className="bf-hero__copy">
          <span className="bf-eyebrow">MIAMY · SUCRÉ & SALÉ</span>
          <p className="bf-script">Les bons moments se partagent…</p>
          <h1>La Box Family</h1>
          <p className="bf-hero__tagline">À partager en famille</p>
          <p className="bf-description">Un assortiment généreux de salé, de sucré et de boissons pour réunir tout le monde autour d’un délicieux moment.</p>
          <div className="bf-price">
            <span className="bf-old-price">220 DH</span>
            <strong>199 <small>DH</small></strong>
            <span className="bf-saving">Économisez 21 DH</span>
          </div>
          <div className="bf-actions">
            <a className="bf-button" href={whatsappUrl()} target="_blank" rel="noreferrer">Commander sur WhatsApp <span>↗</span></a>
            <a className="bf-text-link" href="#bf-composition">Découvrir la box ↓</a>
          </div>
          <p className="bf-note">Une box, plusieurs envies, un seul moment à partager.</p>
        </div>
        <div className="bf-hero__visual">
          <div className="bf-image-frame">
            <img src={`${base}images/box-family.webp`} alt="Box Family Miamy avec pizzas, sandwiches, desserts et boissons" />
          </div>
          <div className="bf-sticker"><span>OFFRE</span><strong>-21 DH</strong></div>
          <span className="bf-deco bf-deco--one">✳</span>
          <span className="bf-deco bf-deco--two">♡</span>
        </div>
      </section>

      <section className="bf-intro" id="bf-composition">
        <span className="bf-eyebrow">TOUT LE MONDE Y TROUVE SON BONHEUR</span>
        <h2>Un peu de tout, beaucoup de plaisir.</h2>
        <p>La Box Family rassemble vos envies préférées dans une seule formule gourmande.</p>
        <div className="bf-content-grid">
          {contents.map((item) => (
            <article className="bf-content-card" key={item.title}>
              <span className="bf-content-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="bf-experience">
        <div className="bf-experience__image">
          <img src={`${base}images/box-family.webp`} alt="La Box Family Miamy prête à être partagée" loading="lazy" />
        </div>
        <div className="bf-experience__copy">
          <span className="bf-eyebrow">LE PLAISIR D’ÊTRE ENSEMBLE</span>
          <h2>Faites de votre repas un moment spécial.</h2>
          <p>Un repas en famille, une pause du week-end ou une occasion à célébrer : la Box Family apporte une touche gourmande à vos moments ensemble.</p>
          <a className="bf-inline-link" href={whatsappUrl()} target="_blank" rel="noreferrer">Je choisis ma Box Family ↗</a>
        </div>
      </section>

      <section className="bf-offer">
        <span className="bf-eyebrow">VOTRE MOMENT GOURMAND VOUS ATTEND</span>
        <h2>La Box Family, à prix doux.</h2>
        <p>4 plaisirs à partager, réunis dans une seule box.</p>
        <div className="bf-offer__price"><del>220 DH</del><strong>199 <small>DH</small></strong><span>-21 DH</span></div>
        <a className="bf-button bf-button--light" href={whatsappUrl()} target="_blank" rel="noreferrer">Commander ma Box Family <span>↗</span></a>
        <small className="bf-offer__foot">MIAMY · SUCRÉ & SALÉ</small>
      </section>

      <section className="bf-faq">
        <span className="bf-eyebrow">UNE PETITE QUESTION ?</span>
        <h2>Questions fréquentes</h2>
        <details><summary>Que contient la Box Family ?</summary><p>2 pizzas individuelles, 2 sandwiches ou wraps, 4 desserts maison et 4 jus frais ou sodas.</p></details>
        <details><summary>Quel est le prix promotionnel ?</summary><p>La Box Family est proposée à 199 DH au lieu de 220 DH, soit 21 DH d’économie.</p></details>
        <details><summary>Comment commander ?</summary><p>Cliquez sur l’un des boutons de commande pour envoyer votre demande à Miamy sur WhatsApp.</p></details>
      </section>

      <footer className="bf-footer">
        <a href="#/" className="bf-footer__brand">MIAMY</a>
        <span>Sucré & Salé · Une pause gourmande à chaque instant !</span>
        <a href="https://www.instagram.com/miamy2626/" target="_blank" rel="noreferrer">Instagram ↗</a>
      </footer>
    </div>
  );
}
