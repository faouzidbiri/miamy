import { reviews } from '../data/reviews';
import { useEffect, useRef } from 'react';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import ContactSection from '../components/ContactSection';
import { business, categories, featuredProducts, products } from '../data/menu';
import { useReveal } from '../hooks/useReveal';



export default function HomePage() {
  useReveal([]);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <>
      <section className="hero">
        <video
          ref={videoRef}
          className="hero__video"
          src={`${import.meta.env.BASE_URL}videos/miamy-hero.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />
        <div className="container hero__content">
          <span className="kicker kicker--light hero__kicker">Sucré & Salé · Fait maison</span>
          <h1 className="hero__title">
            Une pause gourmande
            <span className="script">à chaque instant !</span>
          </h1>
          <div className="hero__actions">
            <a href={business.contact.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg">
              <Icon name="bag" size={20} /> Commander maintenant <Icon name="arrowRight" size={20} />
            </a>
            <a href="#/menu" className="btn btn--outline-light btn--lg"><Icon name="note" size={20} /> Voir le menu</a>
          </div>
          <ul className="hero__facts">
            <li><strong>{products.length}</strong><span>gourmandises à la carte</span></li>
            <li><strong>{categories.length}</strong><span>univers sucrés & salés</span></li>
            <li><strong><Icon name="truck" size={26} /></strong><span>Livraison disponible</span></li>
          </ul>
        </div>
        <a href="#categories" className="hero__scroll" aria-label="Défiler vers le bas" onClick={(e) => { e.preventDefault(); document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }); }}><span /></a>
      </section>

      <div className="home-benefits">
        <ul className="container home-benefits__list">
          {[
            ['chef', 'Fait maison', 'Recettes artisanales'],
            ['leaf', 'Ingrédients frais', 'Sélection de qualité'],
            ['truck', 'Livraison rapide', 'À domicile ou au bureau'],
            ['bag', 'Commande facile', 'En quelques clics'],
          ].map(([icon, title, detail]) => (
            <li key={title}>
              <Icon name={icon} size={36} />
              <div><strong>{title}</strong><small>{detail}</small></div>
            </li>
          ))}
        </ul>
      </div>

      <section className="section categories" id="categories">
        <div className="container">
          <SectionHeading eyebrow="Nos catégories" title="Un univers sucré & salé" script="Des douceurs qui rendent la vie plus belle" />
          <div className="cat-grid">
            {categories.map((c, i) => (
              <a key={c.id} href={`#/menu?cat=${c.id}`} className="cat-tile" data-reveal style={{ '--delay': `${i * 60}ms` }}>
                <img src={c.cover} alt="" loading="lazy" />
                <span className="cat-tile__shade" />
                <span className="cat-tile__icon"><Icon name={c.icon} size={22} /></span>
                <span className="cat-tile__text">
                  <strong>{c.name}</strong>
                  <small>{products.filter((p) => p.category === c.id).length} produits <Icon name="arrowRight" size={14} /></small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="Notre sélection" title="Les incontournables Miamy" script="Le goût du fait maison" />
          <div className="product-grid">
            {featuredProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          <div className="center mt-xl" data-reveal>
            <a href="#/menu" className="btn btn--dark btn--lg">Voir toute la carte <Icon name="arrowRight" size={18} /></a>
          </div>
        </div>
      </section>

      <section className="section about-teaser">
        <div className="container about-teaser__grid">
          <div className="about-teaser__media" data-reveal>
<img
  src={`${import.meta.env.BASE_URL}images/about-tarte.webp`}
  alt="Tarte aux fruits Miamy"
  loading="lazy"
/>            <span className="about-teaser__stamp script">Plus qu’une gourmandise, une émotion !</span>
          </div>
          <div className="about-teaser__text" data-reveal style={{ '--delay': '120ms' }}>
            <span className="kicker">Notre histoire</span>
            <h2>À propos de Miamy</h2>
            {business.story.map((t) => <p key={t}>{t}</p>)}
            <ul className="mini-values">
              {business.values.slice(0, 3).map((v) => (
                <li key={v.title}><span><Icon name={v.icon} size={20} /></span>{v.title}</li>
              ))}
            </ul>
            <a href="#/a-propos" className="btn btn--ghost">En savoir plus <Icon name="arrowRight" size={18} /></a>
          </div>
        </div>
      </section>

      <section className="container boxes-banner">
        <img
          src={`${import.meta.env.BASE_URL}images/box-sharing-banner.jpg`}
          alt=""
          className="boxes-banner__bg"
          loading="lazy"
        />
        <div className="boxes-banner__inner">
          <h2>Des moments gourmands<br />à partager</h2>
          <p>Découvrez nos boxes et formules, idéales pour vos pauses, vos repas et vos occasions spéciales.</p>
          <a href="#/menu?cat=boxes" className="btn btn--primary">Découvrir nos boxes &amp; formules <Icon name="arrowRight" size={16} /></a>
        </div>
      </section>

      <section className="section miamy-reviews" aria-label="Avis clients">
        <div className="container">
          <SectionHeading eyebrow="Nos avis clients" title="Ils parlent de Miamy" script="Merci pour vos retours qui nous donnent encore plus de passion !" />
          <div className="miamy-reviews__window" tabIndex={0} role="group" aria-label="Témoignages des clients">
            <div className="miamy-reviews__track">
              {[0, 1].map(copy => (
                <div className="miamy-reviews__group" key={copy} aria-hidden={copy === 1 || undefined}>
                  {reviews.map(([name, rating, quote]) => (
                    <figure className="miamy-reviews__card" key={name}>
                      <span className="miamy-reviews__stars" role="img" aria-label={rating + " étoiles sur 5"}>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
                      <blockquote>“{quote}”</blockquote>
                      <figcaption><span aria-hidden="true">{name[0]}</span>{name}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
