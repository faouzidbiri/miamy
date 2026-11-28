# Miamy · Sucré & Salé — site web

Site vitrine et de commande construit avec **React + Vite**, à partir du catalogue Miamy.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # tester la version de production
```

## Structure

```
public/images/          photos extraites du catalogue (WebP) + logo
src/data/menu.js        tout le contenu : catégories, produits, prix, contact
src/context/CartContext.jsx   panier (useReducer + localStorage)
src/hooks/              routeur par hash, animations au défilement
src/components/         Header, Footer, ProductCard, CartDrawer, CartLine, QuantitySelector, ContactSection…
src/pages/              Accueil, Menu, Fiche produit, Panier, À propos, Contact
src/index.css           design system (couleurs, typographies, responsive)
```

## Modifier le contenu

Tout est dans `src/data/menu.js` : changez un prix, ajoutez un produit (avec son image dans `public/images/`),
ou mettez à jour le numéro WhatsApp / Instagram dans `business.contact`.

## Commande

Le panier est conservé dans le navigateur (localStorage). Le bouton « Commander sur WhatsApp »
envoie le récapitulatif complet (articles, options, total, précisions) au numéro Miamy.

Routes : `#/` · `#/menu` · `#/menu?cat=boissons` · `#/produit/<id>` · `#/panier` · `#/a-propos` · `#/contact`
