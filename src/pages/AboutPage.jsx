import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import { useReveal } from '../hooks/useReveal';
import './AboutPage.css';

const photo = (name) => `${import.meta.env.BASE_URL}images/about-${name}.jpg`;

const commitments = [
  ['leaf', 'Des ingrédients frais', 'Des ingrédients sélectionnés avec soin pour des saveurs authentiques.'],
  ['chef', 'Le savoir-faire maison', 'Des créations préparées avec passion par notre équipe.'],
  ['award', 'La qualité avant tout', 'Une attention portée à chaque détail, du choix des produits à la présentation.'],
  ['heart', 'Votre satisfaction', 'Une expérience gourmande pensée pour vous, avec un service attentif et rapide.'],
];

const steps = [
  ['ingredients', 'Farine, œufs, beurre et fraises sur un plan de travail', 'leaf', 'La sélection', 'Des ingrédients de qualité pour un goût incomparable.'],
  ['preparation', 'Une fraise posée à la main sur une tarte aux fruits', 'chef', 'La préparation', 'Des recettes maîtrisées et un travail fait avec passion.'],
  ['packaging', 'Une boîte Miamy avec un croissant et une tartelette', 'box', 'La touche finale', 'Des créations soignées, prêtes à être dégustées et partagées.'],
];

export default function AboutPage() {
  useReveal([]);
  return (
    <div className="about-page">
      <section className="page-hero">
        <img className="page-hero__bg" src={photo('berries')} alt="" />
        <div className="container page-hero__content">
          <span className="kicker kicker--light">Notre histoire</span>
          <h1>À propos de Miamy</h1>
          <p className="script">Plus qu’une gourmandise, une émotion !</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-teaser__grid">
          <div className="about-teaser__media">
            <img src={photo('chef')} alt="Un pâtissier décore une tarte aux fruits à la poche à douille" />
          </div>
          <div className="about-teaser__text">
            <span className="kicker">Notre histoire</span>
            <h2>Le plaisir du bon goût, signé Miamy</h2>
            <p>Chez Miamy, nous croyons que les petits plaisirs du quotidien méritent une attention particulière.</p>
            <p>Du sucré au salé, notre univers gourmand réunit des créations pensées pour accompagner vos pauses, vos envies et vos moments de partage.</p>
            <p>Notre ambition est simple : vous offrir une expérience gourmande où le goût, la fraîcheur et le plaisir se rencontrent.</p>
            <p className="script about-quote">Miamy, bien plus qu’une pause gourmande.</p>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="Nos engagements" title="Ce qui nous anime" script="Le goût du fait maison" />
          <div className="values">
            {commitments.map(([icon, title, text]) => (
              <div key={title} className="value">
                <span className="value__icon"><Icon name={icon} size={34} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Les coulisses de Miamy" title="Notre savoir-faire" script="La passion dans chaque détail" />
        <div className="about-steps">
          {steps.map(([image, alt, icon, title, text]) => (
            <article key={title}>
              <img src={photo(image)} alt={alt} loading="lazy" />
              <h3><Icon name={icon} size={22} /> {title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container about-invite">
        <img src={photo('platter')} alt="" loading="lazy" />
        <div>
          <span className="kicker kicker--light">Laissez-vous tenter</span>
          <h2>Et si on se faisait plaisir ?</h2>
          <p>Découvrez notre univers gourmand et trouvez votre prochaine gourmandise.</p>
          <a href="#/menu" className="btn btn--primary">Découvrir notre carte <Icon name="arrowRight" size={18} /></a>
        </div>
      </section>
    </div>
  );
}
