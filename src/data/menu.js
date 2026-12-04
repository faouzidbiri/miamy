import { productDescriptions } from './productDescriptions';
// Contenu extrait du catalogue « Miamy – Sucré & Salé ».
// Noms, prix (DH) et descriptions sont repris tels quels du catalogue.

const img = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;
export const business = {
  name: 'Miamy',
  tagline: 'Sucré & Salé',
  slogan: 'Une pause gourmande à chaque instant !',
  currency: 'DH',
  story: [
    'Miamy est née d’une passion simple : partager le plaisir du bon goût.',
    'Notre aventure commence avec l’envie de créer des moments gourmands uniques, où chaque bouchée raconte une histoire de qualité, de fraîcheur et d’amour du fait maison.',
  ],
  quote: 'Plus qu’une gourmandise, une émotion !',
  values: [
    { icon: 'leaf', title: 'Ingrédients frais & naturels', text: 'Nous sélectionnons les meilleurs ingrédients pour des saveurs authentiques.' },
    { icon: 'chef', title: 'Fait maison avec passion', text: 'Chaque produit est préparé avec soin par nos chefs pâtissiers et cuisiniers.' },
    { icon: 'award', title: 'Qualité garantie', text: 'Nous veillons à vous offrir des produits savoureux, sûrs et toujours frais.' },
    { icon: 'truck', title: 'Service rapide & efficace', text: 'Votre commande est préparée avec soin et livrée dans les meilleurs délais.' },
    { icon: 'heart', title: 'Votre satisfaction, notre priorité', text: 'Votre bonheur est notre plus belle réussite.' },
  ],
  contact: {
    whatsappNumber: '212770465016',
    whatsappUrl: 'https://wa.me/212770465016',
    instagramHandle: 'miamy_officile',
    instagramUrl: 'https://www.instagram.com/miamy2626/',
    delivery: 'Nous livrons vos envies gourmandes jusqu’à chez vous !',
  },
};

export const categories = [
  { id: 'patisseries', name: 'Gâteaux & Pâtisseries', short: 'Pâtisseries', icon: 'croissant', subtitle: 'Des douceurs qui rendent la vie plus belle', cover: img('tarte-aux-fruits') },
  { id: 'desserts', name: 'Cookies & Desserts', short: 'Desserts', icon: 'cupcake', subtitle: 'Des douceurs irrésistibles pour tous les gourmands', cover: img('brownie') },
  { id: 'crepes', name: 'Crêpes & Pancakes', short: 'Crêpes', icon: 'crepe', subtitle: 'Moelleuses, sucrées ou salées', cover: img('crepe-choco-fraise') },
  { id: 'sale', name: 'Le Salé', short: 'Salé', icon: 'burger', subtitle: 'Des saveurs qui réveillent vos papilles', cover: img('pizza-poulet-champignons') },
  { id: 'boxes', name: 'Boxes & Formules', short: 'Boxes', icon: 'box', subtitle: 'Des moments gourmands à partager', cover: img('box-family') },
  { id: 'boissons', name: 'Boissons', short: 'Boissons', icon: 'cup', subtitle: 'Des saveurs qui réchauffent vos moments', cover: img('smoothies') },
];

// Groupes de boissons / desserts tels qu'ils apparaissent dans le catalogue
const groups = {
  smoothies: { group: 'Smoothies', groupSubtitle: 'Frais & Naturels', image: img('smoothies'), description: 'Des smoothies onctueux et gourmands, préparés avec des fruits frais et de qualité, pour une pause saine et vitaminée.', tags: ['Fruits frais', 'Riches en vitamines', 'Sans conservateurs'] },
  cafes: { group: 'Cafés & Lattés', groupSubtitle: 'Énergie & Douceur', image: img('cafes-lattes'), description: 'Des cafés savoureux et rafraîchissants, pour un moment de plaisir unique.', tags: ['Café de qualité', 'Servis frais', 'Goût authentique'] },
  milkshakes: { group: 'Milkshakes', groupSubtitle: 'Gourmands & Onctueux', image: img('milkshakes'), description: 'Des milkshakes généreux et crémeux, aux saveurs irrésistibles.', tags: ['Crème fraîche', 'Saveurs variées', 'Un pur moment de plaisir'] },
  dessertsMaison: { group: 'Desserts Maison', groupSubtitle: 'Fait avec Amour', image: img('desserts-maison'), description: 'Des desserts faits maison, avec des ingrédients de qualité, pour une fin de repas parfaite.', tags: ['Fait maison', 'Ingrédients sélectionnés', '100% gourmand'] },
  chocolats: { group: 'Chocolats Chauds', groupSubtitle: 'Douceur & Réconfort', image: img('chocolats-chauds'), description: 'Un chocolat chaud onctueux, parfait pour se réchauffer et se faire plaisir.', tags: ['Chocolat pur beurre', 'Crème fouettée', 'Moment réconfortant'] },
  thesBon: { group: 'Thés & Infusions', groupSubtitle: 'Naturellement Bon', image: img('thes-glaces'), description: 'Des thés et infusions aux arômes naturels, pour une pause tout en douceur.', tags: ['Ingrédients naturels', 'Sans arômes artificiels', 'Bien-être au naturel'] },
  fraiches: { group: 'Boissons Fraîches', groupSubtitle: 'Fraîches & Rafraîchissantes', image: img('boissons-fraiches'), description: 'Une pause fraîcheur à chaque moment : naturel, frais, délicieux.', tags: ['Naturel', 'Frais', 'Délicieux'] },
  thesApaisants: { group: 'Thés & Infusions', groupSubtitle: 'Naturellement Apaisants', image: img('thes-infusions'), description: 'Une touche de chaleur… à chaque moment son plaisir !', tags: ['Menthe', 'Camomille', 'Verveine', 'Fruits rouges'] },
  chaudes: { group: 'Boissons Chaudes', groupSubtitle: 'Chaleur & Réconfort', image: img('boissons-chaudes'), description: 'Une touche de chaleur… à chaque moment son plaisir !', tags: ['Chaleur', 'Réconfort'] },
};

const fromGroup = (key, id, name, price, extra = {}) => ({ id, name, price, ...groups[key], ...extra });

const infusionChoices = [{ label: 'Parfum', choices: ['Menthe', 'Camomille', 'Verveine', 'Fruits rouges'] }];

const raw = [
  // ——— Gâteaux & Pâtisseries
  { id: 'croissant', category: 'patisseries', name: 'Croissant', price: 4, image: img('croissant'), description: 'Pâte feuilletée croustillante au bon goût de beurre.', tags: ['Fait maison', 'Idéal pour le petit-déjeuner'] },
  { id: 'pain-au-chocolat', category: 'patisseries', name: 'Pain au chocolat', price: 2, image: img('pain-au-chocolat'), description: 'Une viennoiserie gourmande au cœur de chocolat fondant.', tags: ['Fait maison', 'Idéal avec un café'] },
  { id: 'brioche', category: 'patisseries', name: 'Brioche', price: 3, image: img('brioche'), description: 'Moelleuse et légèrement sucrée, parfaite pour toutes les envies.', tags: ['Fait maison', 'Texture légère et aérienne'] },
  { id: 'mini-viennoiseries', category: 'patisseries', name: 'Mini viennoiseries', price: 6, image: img('mini-viennoiseries'), description: 'Un assortiment de petites douceurs pour un moment gourmand.', tags: ['Fait maison', 'Idéal pour le partage'] },
  { id: 'tarte-aux-fruits', category: 'patisseries', name: 'Tarte aux fruits', price: 12, image: img('tarte-aux-fruits'), description: 'Une pâte sablée délicate garnie de fruits frais et de crème onctueuse.', tags: ['Fait maison', 'Fraîche et gourmande'], featured: true },
  { id: 'eclair', category: 'patisseries', name: 'Éclair', price: 7, image: img('eclair'), description: 'Une pâte légère et une crème onctueuse, recouverte de chocolat.', tags: ['Fait maison', 'Un classique intemporel'] },

  // ——— Cookies & Desserts
  { id: 'cookies-chocolat', category: 'desserts', name: 'Cookies chocolat', price: 5, image: img('cookies-chocolat'), description: 'Des cookies moelleux et gourmands aux pépites de chocolat.', tags: ['Fait maison', 'Idéal pour une pause sucrée'] },
  { id: 'brownie', category: 'desserts', name: 'Brownie', price: 16, image: img('brownie'), description: 'Un brownie fondant au chocolat intense, pour les vrais amateurs.', tags: ['Fait maison', 'Texture fondante et chocolatée'], featured: true },
  { id: 'dessert-en-coupe', category: 'desserts', name: 'Dessert en coupe', price: 7, image: img('dessert-en-coupe'), description: 'Une douceur en verrine, légère et savoureuse.', tags: ['Fait maison', 'Idéal pour toutes les occasions'] },
  { id: 'dessert-chocolate', category: 'desserts', name: 'Dessert chocolaté', price: 7, image: img('dessert-chocolate'), description: 'Une crème onctueuse au chocolat, riche en saveurs.', tags: ['Fait maison', 'Intense et fondant'] },
  { id: 'dessert-fruite', category: 'desserts', name: 'Dessert fruité', price: 6, image: img('dessert-fruite'), description: 'Une verrine fraîche et colorée aux fruits de saison.', tags: ['Fait maison', 'Légère et rafraîchissante'] },
  { id: 'patisserie-individuelle', category: 'desserts', name: 'Pâtisserie individuelle', price: 10, image: img('patisserie-individuelle'), description: 'Une petite gourmandise élégante et raffinée.', tags: ['Fait maison', 'Parfaite pour un moment spécial'] },
  fromGroup('dessertsMaison', 'tiramisu', 'Tiramisu', 15, { category: 'desserts' }),
  fromGroup('dessertsMaison', 'mousse-au-chocolat', 'Mousse au Chocolat', 13, { category: 'desserts' }),
  fromGroup('dessertsMaison', 'creme-caramel', 'Crème Caramel', 13, { category: 'desserts' }),
  fromGroup('dessertsMaison', 'cheesecake', 'Cheesecake', 17, { category: 'desserts' }),

  // ——— Crêpes & Pancakes
  { id: 'crepe-choco-fraise', category: 'crepes', group: 'Crêpe', name: 'Choco-Fraise', price: 25, image: img('crepe-choco-fraise'), description: 'Une crêpe moelleuse garnie de chocolat fondant, de fraises fraîches et de noisettes croquantes.', tags: ['Fraises fraîches', 'Chocolat fondant', 'Noisettes croquantes'], featured: true },
  { id: 'pancakes-fruits-rouges', category: 'crepes', group: 'Pancakes', name: 'Fruits Rouges', price: 20, image: img('pancakes-fruits-rouges'), description: 'Pancakes moelleux accompagnés d’un assortiment de fruits rouges frais et d’un filet de sirop d’érable.', tags: ['Fruits rouges frais', 'Sirop d’érable', 'Pancakes moelleux'], featured: true },
  { id: 'crepe-fromage-fondant', category: 'crepes', group: 'Crêpe', name: 'Fromage Fondant', price: 25, image: img('crepe-fromage-fondant'), description: 'Une crêpe salée généreuse au fromage fondant, accompagnée d’une salade fraîche.', tags: ['Fromage fondant', 'Salade fraîche', 'Recette maison'] },

  // ——— Le Salé
  { id: 'sandwich-poulet', category: 'sale', name: 'Sandwich Poulet', price: 22, image: img('sandwich-poulet'), description: 'Pain moelleux, poulet grillé, salade, tomate, fromage et sauce maison.', tags: ['Poulet grillé', 'Légumes frais', 'Sauce maison'], featured: true },
  { id: 'panini-jambon-fromage', category: 'sale', name: 'Panini Jambon & Fromage', price: 20, image: img('panini'), description: 'Pain panini croustillant, jambon de dinde, fromage fondant et sauce maison.', tags: ['Jambon de dinde', 'Fromage fondant', 'Sauce maison'] },
  { id: 'wrap-poulet', category: 'sale', name: 'Wrap Poulet', price: 36, image: img('wrap-poulet'), description: 'Tortilla garnie de poulet grillé, salade, tomate, fromage et sauce au choix.', tags: ['Poulet grillé', 'Légumes frais', 'Sauce au choix'] },
  { id: 'pizza-poulet-champignons', category: 'sale', name: 'Pizza Poulet & Champignons', price: 30, image: img('pizza-poulet-champignons'), description: 'Pâte maison, sauce tomate, poulet, champignons, fromage et origan.', tags: ['Pâte maison', 'Poulet grillé', 'Champignons frais'], featured: true },
  { id: 'mini-pizzas-variees', category: 'sale', name: 'Mini Pizzas Variées', price: 10, unit: 'pièce', image: img('mini-pizzas'), description: 'Petites pizzas gourmandes au choix : thon, poulet, légumes ou jambon.', tags: ['Pâte maison', 'Ingrédients frais', 'Cuisson au four'], options: [{ label: 'Garniture', choices: ['Thon', 'Poulet', 'Légumes', 'Jambon'] }] },
  { id: 'feuilletes-sales', category: 'sale', name: 'Feuilletés Salés Assortiment', price: 10, unit: 'pièce', image: img('feuilletes-sales'), description: 'Pâtisseries salées farcies au fromage, thon, poulet ou légumes.', tags: ['Pâte feuilletée', 'Farce au choix', 'Produit maison'], options: [{ label: 'Farce', choices: ['Fromage', 'Thon', 'Poulet', 'Légumes'] }] },

  // ——— Boxes & Formules
  { id: 'box-classique', category: 'boxes', name: 'Box Classique', subtitle: 'Le parfait équilibre', price: 50, image: img('box-classique'), description: 'Le parfait équilibre.', includes: ['1 Sandwich au choix', '1 Dessert maison', '1 Jus frais'], tags: ['Salé', 'Sucré', 'Boisson'] },
  { id: 'box-gourmande', category: 'boxes', name: 'Box Gourmande', subtitle: 'Un moment de plaisir', price: 70, image: img('box-gourmande'), description: 'Un moment de plaisir.', includes: ['1 Panini ou Wrap', '1 Dessert maison', '1 Jus frais ou Soda'], tags: ['Salé', 'Sucré', 'Boisson'], options: [{ label: 'Salé', choices: ['Panini', 'Wrap'] }, { label: 'Boisson', choices: ['Jus frais', 'Soda'] }], featured: true },
  { id: 'box-family', category: 'boxes', name: 'Box Family', subtitle: 'À partager en famille', price: 120, image: img('box-family'), description: 'À partager en famille.', includes: ['2 Pizzas individuelles', '2 Sandwichs ou Wraps', '4 Desserts maison', '4 Jus frais ou Sodas'], tags: ['Salé', 'Sucré', 'Boisson'], options: [{ label: 'Sandwichs ou Wraps', choices: ['Sandwichs', 'Wraps'] }, { label: 'Boissons', choices: ['Jus frais', 'Sodas'] }] },
  { id: 'formule-duo', category: 'boxes', name: 'Formule Duo', subtitle: 'Le duo parfait', price: 40, image: img('formule-duo'), description: 'Le duo parfait.', includes: ['2 Boissons chaudes ou froides', '1 Pâtisserie au choix'], tags: ['Boisson', 'Sucré'], options: [{ label: 'Boissons', choices: ['Chaudes', 'Froides'] }] },
  { id: 'formule-brunch', category: 'boxes', name: 'Formule Brunch', subtitle: 'Le plaisir du matin', price: 50, image: img('formule-brunch'), description: 'Le plaisir du matin.', includes: ['1 Viennoiserie', '1 Bowl ou Salade de fruits', '1 Boisson chaude ou froide'], tags: ['Salé', 'Sucré', 'Boisson'], options: [{ label: 'Fruits', choices: ['Bowl', 'Salade de fruits'] }, { label: 'Boisson', choices: ['Chaude', 'Froide'] }] },
  { id: 'formule-etudiante', category: 'boxes', name: 'Formule Étudiante', subtitle: 'Bon goût, petit prix', price: 45, image: img('formule-etudiante'), description: 'Bon goût, petit prix.', includes: ['1 Sandwich ou Panini', '1 Dessert maison', '1 Jus frais ou Soda'], tags: ['Salé', 'Sucré', 'Boisson'], options: [{ label: 'Salé', choices: ['Sandwich', 'Panini'] }, { label: 'Boisson', choices: ['Jus frais', 'Soda'] }] },

  // ——— Boissons
  fromGroup('smoothies', 'smoothie-fraise-banane', 'Fraise & Banane', 18),
  fromGroup('smoothies', 'smoothie-mangue-passion', 'Mangue Passion', 20),
  fromGroup('smoothies', 'smoothie-fruits-rouges', 'Fruits Rouges', 22, { featured: true }),
  fromGroup('cafes', 'cafe-glace', 'Café Glacé', 10),
  fromGroup('cafes', 'latte-macchiato', 'Latte Macchiato', 12),
  fromGroup('cafes', 'cappuccino-glace', 'Cappuccino Glacé', 10),
  fromGroup('cafes', 'mocha-frappe', 'Mocha Frappé', 14),
  fromGroup('milkshakes', 'milkshake-chocolat', 'Chocolat', 16),
  fromGroup('milkshakes', 'milkshake-fraise', 'Fraise', 16),
  fromGroup('milkshakes', 'milkshake-vanille', 'Vanille', 14),
  fromGroup('milkshakes', 'milkshake-oreo', 'Oreo', 18),
  fromGroup('chocolats', 'chocolat-classique', 'Chocolat Classique', 8),
  fromGroup('chocolats', 'chocolat-chantilly', 'Chocolat Chantilly', 12),
  fromGroup('chocolats', 'chocolat-gourmand', 'Chocolat Gourmand', 14),
  fromGroup('thesBon', 'the-menthe', 'Thé Menthe', 6),
  fromGroup('thesBon', 'the-vert-16', 'Thé Vert', 6),
  fromGroup('thesBon', 'infusion-aux-fruits', 'Infusion aux Fruits', 8),
  fromGroup('fraiches', 'jus-orange', 'Jus d’orange frais', 10),
  fromGroup('fraiches', 'jus-citron', 'Jus de citron frais', 8),
  fromGroup('fraiches', 'jus-fruits', 'Jus de fruits (au choix)', 12),
  fromGroup('fraiches', 'the-glace-maison', 'Thé glacé maison', 8),
  fromGroup('fraiches', 'citronnade-maison', 'Citronnade maison', 6),
  fromGroup('fraiches', 'mojito-sans-alcool', 'Mojito sans alcool', 10),
  fromGroup('fraiches', 'smoothie-au-choix', 'Smoothie (au choix)', 14),
  fromGroup('thesApaisants', 'the-a-la-menthe', 'Thé à la menthe', 3),
  fromGroup('thesApaisants', 'the-noir', 'Thé noir', 3),
  fromGroup('thesApaisants', 'the-vert-10', 'Thé vert', 3),
  fromGroup('thesApaisants', 'infusion-au-choix', 'Infusion (au choix)', 3, { options: infusionChoices }),
  fromGroup('thesApaisants', 'tisane-au-choix', 'Tisane (au choix)', 3, { options: infusionChoices }),
  fromGroup('chaudes', 'cafe-expresso', 'Café expresso', 3),
  fromGroup('chaudes', 'cafe-americain', 'Café américain', 5),
  fromGroup('chaudes', 'cafe-latte', 'Café latte', 8),
  fromGroup('chaudes', 'cappuccino', 'Cappuccino', 6),
  fromGroup('chaudes', 'chocolat-chaud', 'Chocolat chaud', 8),
  fromGroup('chaudes', 'chocolat-viennois', 'Chocolat viennois', 10),
  fromGroup('chaudes', 'cafe-au-lait', 'Café au lait', 6),
];

export const products = raw.map((p) => ({
  category: 'boissons',
  ...p,
  ...(productDescriptions[p.id] && {
    image: `${import.meta.env.BASE_URL}images/catalogue/${p.id}.jpg`,
    description: productDescriptions[p.id],
  }),
}));

export const getProduct = (id) => products.find((p) => p.id === id);
export const getCategory = (id) => categories.find((c) => c.id === id);
export const featuredProducts = products.filter((p) => p.featured);

/** Nom complet affiché (ex. « Milkshakes · Chocolat ») pour les articles d'un groupe. */
export const fullName = (p) => (p.group ? `${p.group} · ${p.name}` : p.name);
