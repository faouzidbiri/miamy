import { ProductClosingBanner } from '../components/ProductCampaign';
import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon';
import QuantitySelector from '../components/QuantitySelector';
import { formatPrice } from '../utils/format';
import './BoxGourmande.css';

const asset = (name) => import.meta.env.BASE_URL + 'images/gourmande-' + name + '.jpg';
const pictures = { Panini: 'panini', Wrap: 'wrap', 'Jus frais': 'brand-jus', Soda: 'soda' };
const benefits = [
  ['salty', 'Un plat généreux', 'Un panini ou un wrap croustillant et savoureux.'],
  ['sweet', 'Un dessert maison', 'Une douceur préparée par nos soins.'],
  ['drink', 'Une boisson fraîche', 'Jus frais ou soda, selon vos envies.'],
  ['fresh', 'Des ingrédients de qualité', 'Frais, sélectionnés et préparés avec soin.'],
];
const assurances = [
  ['bag', 'Un repas complet', 'Sucré + salé + boisson'],
  ['leaf', 'Des ingrédients frais', 'Sélectionnés avec soin'],
  ['truck', 'Livraison à Marrakech', 'Et dans ses environs'],
  ['card', 'Paiement à la livraison', 'À réception de votre box'],
];
const reviews = [
  ['Yassine B.', 'review-yassine', 'snapshot-home', 'Box ouverte avec panini, brownie et jus sur une table de cuisine', 'Un repas complet et surtout délicieux ! Le panini est généreux et le dessert excellent.'],
  ['Imane K.', 'review-imane', 'snapshot-desk', 'Box avec wrap, brownie et soda sur un bureau', 'J’adore ! Tout est frais et bien présenté. La commande est simple et la livraison rapide.'],
  ['Salma M.', 'review-salma', 'snapshot-picnic', 'Box complète avec panini, brownie et jus sur une table de pique-nique', 'Excellent rapport qualité-prix. C’est devenu ma box préférée chez Miamy !'],
];
const faq = [
  ['Que contient la Box Gourmande ?', 'Un panini ou un wrap, un dessert maison et un jus frais ou un soda.'],
  ['Puis-je modifier ma commande ?', 'Avant la confirmation, ajustez votre panier. Ensuite, écrivez-nous sur WhatsApp pour vérifier les modifications possibles.'],
  ['Où livrez-vous ?', 'Nous livrons à Marrakech et dans ses environs. Précisez votre adresse pour confirmer votre zone.'],
  ['Quels sont les délais de livraison ?', 'Comptez généralement 30 à 60 minutes selon la commande et votre adresse.'],
  ['Quels sont les moyens de paiement ?', 'Vous pouvez régler à la livraison. Pour les autres options, contactez-nous lors de la confirmation.'],
  ['Et si je ne suis pas satisfait(e) ?', <>Expliquez-nous le problème depuis notre <a href="#/contact">page Contact</a> pour que nous puissions vous répondre.</>],
];

function BoxReviews() {
  const strip = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const move = (direction) => {
    const list = strip.current;
    const cards = [...list.children];
    const positions = [...new Set(cards.map(card => Math.min(card.offsetLeft, list.scrollWidth - list.clientWidth)))];
    const nearest = positions.reduce((best, x, i) => Math.abs(x - list.scrollLeft) < Math.abs(positions[best] - list.scrollLeft) ? i : best, 0);
    const next = (nearest + direction + positions.length) % positions.length;
    list.scrollTo({ left: positions[next], behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const update = () => {
      clearInterval(timer);
      if (!paused && !hovered && !focused && !motion.matches && !document.hidden) {
        timer = setInterval(() => move(1), 5000);
      }
    };
    update();
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [paused, hovered, focused]);
  return (
    <section className="box-feedback" aria-label="Avis sur la Box Gourmande"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={e => setFocused(e.currentTarget.contains(e.relatedTarget))}>
      <h2>Ils ont goûté… et recommandent Miamy !</h2>
      <div className="box-feedback__strip" ref={strip}>
        {reviews.map(([name, portrait, image, alt, quote]) => (
          <figure key={name}>
            <img className="box-feedback__food" src={asset(image)} alt={alt} loading="lazy" />
            <figcaption><img src={asset(portrait)} width="38" height="38" alt="" loading="lazy" />
              <div><b>{name}</b><span aria-label="5 étoiles sur 5">★★★★★</span></div>
            </figcaption>
            <blockquote>« {quote} »</blockquote>
          </figure>
        ))}
      </div>
      <div className="box-feedback__controls">
        <button aria-label="Avis précédent" onClick={() => move(-1)}><Icon name="arrowLeft" /></button>
        <button aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Reprendre le défilement' : 'Pause'}</button>
        <button aria-label="Avis suivant" onClick={() => move(1)}><Icon name="arrowRight" /></button>
      </div>
    </section>
  );
}

export default function BoxGourmande({ product, options, setOptions, qty, setQty, handleAdd, openCart }) {
  const composer = useRef(null);
  const player = useRef(null);
  const video = useRef(null);
  const order = () => {
    composer.current.focus({ preventScroll: true });
    composer.current.scrollIntoView({ block: 'start' });
  };
  const price = formatPrice(product.price);
  return (
    <div className="gourmande">
      <section className="gour-hero">
        <img src={asset('brand-hero')} alt="" />
        <div className="container gour-hero-inner">
          <div className="gour-copy"><b className="gour-pill">★ Box Gourmande</b>
            <h1>Le plaisir complet dans une <em>seule Box !</em></h1>
            <p>Un panini ou un wrap généreux, un dessert maison et une boisson rafraîchissante. L’équilibre parfait entre le salé et le sucré.</p>
            <div className="gour-facts">{[['chef','Fait maison'],['leaf','Ingrédients frais'],['award','Qualité Miamy'],['truck','Livraison rapide']].map(([icon,label]) => <span key={icon}><Icon name={icon} size={26} />{label}</span>)}</div>
            <div className="gour-actions"><button className="btn gour-buy" onClick={order}>Je commande ma Box — {price} <Icon name="arrowRight" /></button>
              <button className="btn btn--outline-light" onClick={() => { player.current.showModal(); video.current.play().catch(() => {}); }}>▷ Voir en vidéo</button></div>
          </div>
          <div className="gour-price"><span>Box Gourmande</span><strong>{price}</strong></div>
        </div>
      </section>
      <dialog className="gour-video" ref={player} aria-label="La Box Gourmande en vidéo" onClose={() => video.current.pause()}>
        <button className="btn" onClick={() => player.current.close()}>Fermer <Icon name="x" /></button>
        <video ref={video} poster={asset('brand-hero')} controls playsInline preload="none" src={import.meta.env.BASE_URL + 'videos/box-gourmande.webm'} />
      </dialog>
      <div className="container gour-body">
        <div className="gour-assurance">{assurances.map(([icon,label,note]) => <span key={icon}><Icon name={icon} size={28}/><span><b>{label}</b><small>{note}</small></span></span>)}</div>
        <section><h2>Pourquoi tout le monde adore la Box Gourmande ?</h2><div className="gour-benefits">{benefits.map(([image,title,text]) => <article key={title}><img src={asset("feature-" + image)} alt="" loading="lazy" /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
        <section><h2>Ce que contient votre Box</h2><div className="gour-contents">{product.includes.map((item,i) => <figure key={item}><img src={asset(['panini','brownie','brand-jus'][i])} alt="" loading="lazy"/><figcaption><strong>{item}</strong><p>{['Un plat savoureux et généreux.','Une douceur préparée maison.','Une pause bien rafraîchissante.'][i]}</p></figcaption></figure>)}</div></section>
        <section className="gour-composer" ref={composer} tabIndex={-1}><h2>Composez votre Box en 2 étapes</h2>
          <div className="gour-config">{product.options.map((group,i) => <fieldset key={group.label}><legend>{i + 1}. Choisissez votre {i === 0 ? 'plat salé' : 'boisson'}</legend>
            <div>{group.choices.map(choice => <label key={choice}><input type="radio" name={group.label} value={choice} checked={options[group.label] === choice} onChange={() => setOptions(prev => ({...prev,[group.label]:choice}))}/><img src={asset(pictures[choice])} alt=""/><b>{choice}</b></label>)}</div></fieldset>)}
            <div className="gour-total"><b>Votre Box Gourmande</b><strong>{formatPrice(qty * product.price)}</strong><QuantitySelector value={qty} onChange={setQty} size="sm"/>
              <button className="btn gour-buy" onClick={() => { handleAdd(); openCart(); }}><Icon name="bag" size={18}/> Ajouter au panier</button></div>
          </div></section>
        <section><h2>Comment ça marche ?</h2>
          <ol className="gour-steps">
            <li><Icon name="chef" /><div><strong>Choisissez votre Box</strong><p>Personnalisez votre plat et votre boisson.</p></div></li>
            <li><Icon name="bag" /><div><strong>Ajoutez au panier</strong><p>Validez votre Box Gourmande à {price}.</p></div></li>
            <li><Icon name="whatsapp" /><div><strong>Confirmez sur WhatsApp</strong><p>Envoyez votre commande depuis le panier.</p></div></li>
          </ol>
        </section>
        <BoxReviews />
        <div className="gour-help">
          <aside className="gour-ready">
            <img src={asset('feature-salty')} alt="" loading="lazy" />
            <div><h2>Prêt à savourer<br />votre <em>Box Gourmande ?</em></h2><p>Un repas complet, gourmand et livré chez vous !</p></div>
          </aside>
          <section><h2>Questions fréquentes (FAQ)</h2><div className="gour-faq">{faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
        </div>
        <div className="gour-service">
          <span><Icon name="truck" /> Livraison à Marrakech</span>
          <span><Icon name="card" /> Paiement à la livraison</span>
          <span><Icon name="chef" /> Préparé maison</span>
          <a href="#/contact"><Icon name="whatsapp" /> Service client</a>
        </div>
        <section className="campaign-section campaign-formulas"><h2>Choisissez votre formule</h2><div>{[[1,'Solo'],[2,'Duo'],[4,'Family']].map(([amount,title]) => <button key={title} aria-pressed={qty === amount} onClick={() => { setQty(amount); order(); }}><h3>{title}</h3><img src={asset('brand-hero')} alt="" loading="lazy"/><span>{amount} × Box Gourmande</span><strong>{formatPrice(amount * product.price)}</strong></button>)}</div></section>
        <ProductClosingBanner product={product} />
      </div>
    <footer className="gour-end product-order-footer"><img src={import.meta.env.BASE_URL + 'images/logo.png'} alt="Miamy Sucré &amp; Salé" /><div><strong>Box Gourmande — {price}</strong><p>Plat + Dessert + Boisson</p></div><button className="btn gour-buy" onClick={order}>Je commande ma Box — {price} <Icon name="arrowRight"/></button></footer>
    </div>
  );
}
