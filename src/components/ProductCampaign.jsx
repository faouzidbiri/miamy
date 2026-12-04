import Icon from '../components/Icon';
import { formatPrice } from '../utils/format';
import { reviews } from '../data/reviews';

export function ProductShowcase({ product, category, offer }) {
  const choices = product.options?.map(o => o.choices.join(' ou ')).join(' · ');
  const perks = [
    [category.icon, product.group || category.short, product.subtitle || offer.headline],
    ['award', 'Le prix à la carte', formatPrice(product.price) + (product.unit ? ' la ' + product.unit : ' par article')],
    [choices ? 'check' : 'bag', choices ? 'À votre goût' : 'À votre rythme', choices || 'Choisissez la quantité à ajouter à votre commande.'],
    ['truck', 'Livraison locale', 'À Marrakech et dans ses environs.'],
  ];
  const notes = product.includes || (product.groupSubtitle ? [product.name, product.description] : product.tags || [product.description]);
  return <>
    <section className="campaign-section"><h2>Pourquoi choisir <em>Miamy</em> ?</h2>
      <div className="campaign-perks">{perks.map(([icon,title,detail]) => <article key={title}><Icon name={icon} size={34} /><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </section>
    <section className="campaign-story">
      <img src={product.image} alt="" loading="lazy" />
      <div><h2>{offer.chapter}</h2><p>{offer.story}</p></div>
    </section>
    <section className="campaign-section"><h2>Ce que vous recevez</h2>
      <div className="campaign-plate">
        <div><Icon name={category.icon} /><h3>{product.name}</h3><p>{product.includes ? product.subtitle : product.description}</p></div>
        <img src={product.image} alt={product.name} loading="lazy" />
        <div><Icon name={product.includes ? 'box' : 'note'} /><h3>{product.includes ? 'Dans votre formule' : 'À la carte'}</h3>
          <ul>{(product.groupSubtitle && !product.includes ? [product.group, formatPrice(product.price)] : notes).map(note => <li key={note}>{note}</li>)}</ul>
        </div>
      </div>
    </section>
    <section className="campaign-section"><h2>Comment ça marche ?</h2>
      <ol className="campaign-how">{[['bag','Choisissez votre sélection','Ajustez la quantité et les options proposées.'],['check','Confirmez sur WhatsApp','Vérifiez le récapitulatif avant de l’envoyer.'],['truck','Recevez votre commande','L’équipe confirme le délai et les frais pour votre adresse.']].map(([icon,title,text]) => <li key={title}><Icon name={icon} size={28}/><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>
  </>;
}

export function BrandReviews() {
  return <section className="campaign-section"><h2>Ils ont goûté… et recommandent <em>Miamy !</em></h2><div className="campaign-reviews">{reviews.map(([name,rating,quote]) => <figure key={name}><figcaption><b>{name}</b><span aria-label={rating + ' étoiles sur 5'}>{'★'.repeat(rating)}{'☆'.repeat(5-rating)}</span></figcaption><blockquote>« {quote} »</blockquote></figure>)}</div></section>;
}

export function ProductClosingBanner({ product }) {
  return <section className="campaign-last"><img src={product.image} loading="lazy" alt="" /><div><h2>Prêt à commander <em>{product.name} ?</em></h2><p>{product.description}</p></div></section>;
}
