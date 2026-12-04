import { useRef, useState } from 'react';
import BoxGourmande from './BoxGourmande';
import Icon from '../components/Icon';
import QuantitySelector from '../components/QuantitySelector';
import { getCategory, getProduct } from '../data/menu';
import { productOffers } from '../data/productOffers';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import './ProductPage.css';
import './BakeryLanding.css';

const pastryImage = name => import.meta.env.BASE_URL + 'images/pain-chocolat-' + name + '.jpg';

const reviewsByProduct = {
  brioche: [
    ['brioche-the', 'Brioche sur son sachet près d’un verre de thé', 5, 'Avec mon thé', 'La première bouchée était toute douce. Avec mon thé à la menthe, je l’ai mangée nature.'],
    ['brioche-bureau', 'Brioche ouverte à la main au bureau', 4, 'À la pause', 'La mie se détache en petits filaments. Pour mon goûter, je la préfère avec un carré de chocolat.'],
    ['brioche-partage', 'Boîte de brioches ouverte sur la table', 5, 'Le goûter en famille', 'On a posé la boîte au milieu de la table. Chacun a garni sa brioche, miel pour les uns, confiture pour les autres.'],
  ],
  croissant: [
    ['croissant-the', 'Croissant sur son sachet à côté d’un verre de thé', 5, 'Au petit-déjeuner', 'J’ai ouvert le sachet pendant que le thé infusait. Les pointes sont bien croustillantes, ma partie préférée !'],
    ['croissant-bureau', 'Mie du croissant ouvert à la main, au bureau', 4, 'À la pause', 'La mie est légère et on sent bien le beurre. Je le préfère juste un peu plus doré.'],
    ['croissant-partage', 'Boîte de croissants ouverte sur le plan de travail', 5, 'En famille', 'On a partagé la boîte de six dimanche matin. Il est resté des miettes partout et pas un seul croissant.'],
  ],
  'pain-au-chocolat': [
    ['pain-chocolat-table', 'Deux pains au chocolat dans leur boîte ouverte sur la table', 5, 'Au petit-déjeuner', 'On a ouvert la boîte au petit-déjeuner. Le feuilletage fait plein de miettes, exactement comme j’aime !'],
    ['pain-chocolat-pause', 'Pain au chocolat ouvert à la main au-dessus du sachet', 4, 'À la pause café', 'Avec mon café, une pièce me suffit. J’aurais juste aimé un peu plus de chocolat aux extrémités.'],
    ['pain-chocolat-carton', 'Boîte de pains au chocolat posée sur une nappe', 5, 'À partager', 'On a pris le lot de six pour le goûter. Il y en avait juste assez pour que chacun en reprenne un.'],
  ],
};

function PastryReviews({ reviews }) {
  const [first, setFirst] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cards = [...reviews.slice(first), ...reviews.slice(0, first), reviews[first]];
  const advance = step => setFirst(current => (current + step + reviews.length) % reviews.length);

  return <section className="bakery-reviews pastry-carousel" aria-labelledby="pastry-review-title">
    <h2 id="pastry-review-title">Les avis en images</h2>
    <p>Exemples d’avis et photos d’illustration.</p>
    <div className="pastry-review-window">
      <div key={first} className="bakery-review-grid pastry-review-track"
        style={{ animationPlayState: paused ? 'paused' : 'running' }} onAnimationEnd={() => advance(1)}>
        {cards.map(([photo, alt, stars, title, quote], n) => <figure key={n} aria-hidden={n === reviews.length || undefined}>
          <img src={import.meta.env.BASE_URL + 'images/' + photo + '.jpg'} alt={alt} loading="lazy" width="92" height="100" />
          <figcaption><strong>{title}</strong><span aria-label={stars + ' étoiles sur 5'}>{'★'.repeat(stars)}{'☆'.repeat(5-stars)}</span><blockquote>« {quote} »</blockquote></figcaption>
        </figure>)}
      </div>
    </div>
    <div className="croissant-review-controls">
      <button type="button" aria-label="Avis précédent" onClick={() => advance(-1)}>←</button>
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Reprendre' : 'Pause'}</button>
      <button type="button" aria-label="Avis suivant" onClick={() => advance(1)}>→</button>
    </div>
  </section>;
}

function PackCard({ product, size, unit, photo, options, onAdd }) {
  const [packs, setPacks] = useState(1);
  const pieces = size * packs;
  return <article className="bakery-pack">
    <img src={photo} alt="" loading="lazy" />
    <h3>{size} {unit}{size > 1 ? 's' : ''}</h3>
    <strong aria-live="polite">{formatPrice(product.price * pieces)}</strong>
    <QuantitySelector size="sm" value={packs} max={Math.floor(99 / size)} onChange={setPacks} label={`Nombre de lots de ${size}`} />
    {packs > 1 && <small>{packs} lots · {pieces} {unit}s</small>}
    <button className="btn launch-cta" onClick={() => onAdd(pieces, options)}><Icon name="bag" size={17} /> Ajouter au panier</button>
  </article>;
}

function Landing({ product }) {
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState(() => Object.fromEntries((product.options || []).map(o => [o.label, o.choices[0]])));
  const panel = useRef(null);
  const category = getCategory(product.category);
  const offer = productOffers[product.id];
  const pairing = offer && getProduct(offer.pairing);
  const reviews = reviewsByProduct[product.id];
  const brioche = product.id === 'brioche';
  const croissant = product.id === 'croissant';
  const chocolate = product.id === 'pain-au-chocolat';
  const pastry = product.category === 'patisseries';
  const isBox = product.category === 'boxes';
  const unit = product.unit || (isBox ? 'formule' : product.category === 'boissons' ? 'boisson' : pastry ? 'pièce' : 'portion');
  const photo = brioche ? import.meta.env.BASE_URL + 'images/brioche-matin.webp' : chocolate ? pastryImage('hero') : product.image;
  const sizes = pastry ? [1,6,12] : [1,2,4];
  const facts = brioche ? ['Une mie moelleuse', 'Une texture légère et aérienne', 'Du matin au goûter'] : chocolate ? ['Un feuilletage croustillant et doré','Un cœur de chocolat fondant','Parfait pour une pause gourmande'] :
    product.includes || (product.groupSubtitle ? [product.group, product.name, 'À déguster à votre rythme'] : product.tags || [product.description]);
  const add = (count, selection) => { addItem(product.id,count,selection); openCart(); };
  const order = () => { panel.current.focus({preventScroll:true}); panel.current.scrollIntoView({block:'start'}); };
  if (product.id === 'box-gourmande') return <BoxGourmande product={product} qty={qty} setQty={setQty} options={options} setOptions={setOptions} handleAdd={() => addItem(product.id,qty,options)} openCart={openCart} />;
  return <div className={'bakery-landing' + (chocolate ? ' bakery-chocolat' : croissant ? ' bakery-croissant' : brioche ? ' bakery-brioche' : '')}>
    <section className="bakery-hero">
      <img src={croissant ? import.meta.env.BASE_URL + 'images/croissant-matin.webp' : photo} alt="" fetchPriority="high" />
      <div className="container bakery-hero-inner"><div className="bakery-copy">
        <a className="bakery-pill" href={`#/menu?cat=${category.id}`}><Icon name={category.icon} size={19} /> {product.name}</a>
        <h1>{brioche ? <>Une brioche moelleuse, <em>tout en douceur.</em></> : croissant ? <>Le croissant <em>du matin.</em></> : chocolate ? <>Le croustillant du feuilletage. <em>Le fondant du chocolat.</em></> : offer?.headline || product.name}</h1>
        <p>{product.description}</p>
        <div className="bakery-attributes"><span><Icon name={category.icon} />{product.tags?.includes('Fait maison') ? 'Fait maison' : category.short}</span>{pairing && <span><Icon name={isBox ? 'box' : 'heart'} />{brioche ? 'Texture légère et aérienne' : chocolate ? 'Idéal avec un café' : isBox ? product.subtitle : 'Avec ' + pairing.name}</span>}</div>
        <button className="btn launch-cta" onClick={order}><Icon name="bag" /> Commander maintenant <Icon name="arrowRight" /></button>
      </div><div className="bakery-price"><strong>{formatPrice(product.price)}</strong><small>/ {unit}</small></div></div>
    </section>
    <div className="container bakery-body">
      <div className="bakery-trust">{[[category.icon,category.short,'À la carte chez Miamy'],['truck','Livraison à Marrakech','Et dans ses environs'],['whatsapp','Confirmation sur WhatsApp','Vérifiez votre commande avec nous']].map(([icon,title,text])=><div key={icon}><Icon name={icon} size={30}/><span><b>{title}</b><small>{text}</small></span></div>)}</div>
      {product.id === 'croissant' ? <section className="croissant-cafe">
        <img src={import.meta.env.BASE_URL + 'images/croissant-cafe.webp'} alt="Croissant ouvert, feuilletage doré et tasse de café" loading="lazy" />
        <div className="croissant-cafe-copy">
          <h2>À l’heure <em>du café</em></h2>
          <p>Des pointes qui craquent, une mie légère au bon goût de beurre.</p>
          <ul><li><Icon name="chef" size={20} /> Fait maison</li><li><Icon name="cup" size={20} /> Idéal au petit-déjeuner</li></ul>
        </div>
      </section> : <section className="bakery-story"><img src={brioche ? import.meta.env.BASE_URL + 'images/brioche-mie.webp' : photo} alt="" loading="lazy" /><div><h2>{brioche || chocolate ? 'Le plaisir à chaque bouchée' : offer?.chapter}</h2><ul>{facts.map((fact,i)=><li key={fact}><Icon name={['chef',category.icon,'heart','cup'][i%4]} size={25}/>{fact}</li>)}</ul></div></section>}
      <section className="bakery-choose" ref={panel} tabIndex={-1}><h2>Choisissez votre quantité</h2>
        {product.options?.map(group=><fieldset key={group.label}><legend>{group.label}</legend>{group.choices.map(choice=><label key={choice}><input type="radio" name={group.label} value={choice} checked={options[group.label]===choice} onChange={()=>setOptions(prev=>({...prev,[group.label]:choice}))}/> {choice}</label>)}</fieldset>)}
        <div className="bakery-packs">{sizes.map(size=><PackCard key={size} size={size} unit={unit} product={product} photo={brioche ? import.meta.env.BASE_URL + 'images/brioche-' + size + '.jpg' : chocolate ? pastryImage(size) : photo} options={options} onAdd={add}/>)}</div>
      </section>
      {brioche && pairing ? <section className="brioche-duo">
        <img src={import.meta.env.BASE_URL + 'images/brioche-chocolat-chaud.webp'} alt="Brioche déchirée à côté d’une tasse de chocolat chaud" loading="lazy" />
        <div className="brioche-duo-copy">
          <h2>La brioche <em>à tremper.</em></h2>
          <p>Un morceau de mie filante, une gorgée de chocolat chaud. Le goûter prend tout son temps.</p>
          <a href={`#/produit/${pairing.id}`}><Icon name="cup" size={18} />{pairing.name} · {formatPrice(pairing.price)}<Icon name="arrowRight" size={17} /></a>
        </div>
      </section> : croissant && pairing ? <section className="croissant-pairing">
        <div className="croissant-pairing-copy">
          <h2>Pourquoi choisir le <em>{product.name} Miamy ?</em></h2>
          <p>{offer.story}</p>
        </div>
        <a href={`#/produit/${pairing.id}`} className="croissant-pairing-link">
          <img src={pairing.image} alt="" loading="lazy" />
          <span><small>À découvrir avec</small><strong>{pairing.name}</strong><b>{formatPrice(pairing.price)}</b></span>
          <Icon name="arrowRight" size={20} />
        </a>
      </section> : <section className="bakery-why"><div><h2>Pourquoi choisir <em>{product.name} Miamy ?</em></h2></div><p>{offer?.story}</p>
        {pairing && <a href={`#/produit/${pairing.id}`}><Icon name={isBox ? 'box' : 'cup'} /><b>{isBox ? 'Une autre formule' : 'À découvrir avec'}</b><span>{pairing.name} · {formatPrice(pairing.price)}</span></a>}
      </section>}
      {reviews && <PastryReviews reviews={reviews} />}
      <section className="bakery-faq"><h2>Questions fréquentes (FAQ)</h2>
        {[[category.icon,'Quelle quantité puis-je commander ?',`Choisissez un lot de ${sizes.join(', ')} ${unit}s, puis ajustez le nombre de lots avant de l’ajouter au panier.`],['truck','Quels sont les frais de livraison ?','Les frais et le délai sont confirmés selon votre adresse.'],['whatsapp','Comment se passe la confirmation ?','Ouvrez votre panier puis envoyez le récapitulatif sur WhatsApp. Miamy confirme votre commande avec vous.']].map(([icon,q,a])=><details key={q}><summary><Icon name={icon}/>{q}</summary><p>{a}</p></details>)}
      </section>
    </div>
    <footer className="bakery-end product-order-footer"><img src={import.meta.env.BASE_URL+'images/logo.png'} alt="Miamy"/><strong>{product.name} — {formatPrice(product.price)} / {unit}</strong><button className="btn launch-cta" onClick={order}>Commander maintenant <Icon name="arrowRight" size={18}/></button></footer>
  </div>;
}

export default function ProductPage({id}) {
  const product=getProduct(id);
  return product ? <Landing key={id} product={product}/> : <div className="container section empty empty--page"><h1>Produit introuvable</h1><a href="#/menu" className="btn btn--primary">Retour au menu</a></div>;
}
