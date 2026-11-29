import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import { business, categories } from '../data/menu';
import { useReveal } from '../hooks/useReveal';

export default function AboutPage() {
  useReveal([]);
  return (
    <div className="about-page">
      <section className="page-hero">
        <div
  className="page-hero__bg"
  style={{
    backgroundImage: `url("${import.meta.env.BASE_URL}images/about-tarte.webp")`
  }}
/>
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Notre histoire</span>
          <h1>À propos de Miamy</h1>
          <p className="script">Plus qu’une gourmandise, une émotion !</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-teaser__grid">
          <div className="about-teaser__media" data-reveal>
              <img
    src={`${import.meta.env.BASE_URL}images/formule-brunch.webp`}
    alt="Formule Brunch Miamy"
  />  
          </div>
          <div className="about-teaser__text" data-reveal style={{ '--delay': '100ms' }}>
            <span className="kicker">Notre histoire</span>
            <h2>Partager le plaisir du bon goût</h2>
            {business.story.map((t) => <p key={t}>{t}</p>)}
            <p className="script about-quote">Miamy… plus qu’une gourmandise, une expérience !</p>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="Nos engagements" title="Ce qui nous anime" script="Le goût du fait maison" />
          <div className="values">
            {business.values.map((v, i) => (
              <div key={v.title} className="value" data-reveal style={{ '--delay': `${i * 70}ms` }}>
                <span className="value__icon"><Icon name={v.icon} size={28} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <SectionHeading eyebrow="Nos catégories" title="Un univers sucré & salé" />
          <div className="chips chips--center" data-reveal>
            {categories.map((c) => (
              <a key={c.id} href={`#/menu?cat=${c.id}`} className="chip"><Icon name={c.icon} size={16} /> {c.name}</a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
