import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import Icon from './components/Icon';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { CartProvider } from './context/CartContext';
import { useRoute } from './hooks/useRoute';
import { business, getProduct } from './data/menu';

function Router({ route }) {
  switch (route.page) {
    case 'menu': return <MenuPage query={route.query} />;
    case 'produit': return <ProductPage id={route.param} />;
    case 'panier': return <CartPage />;
    case 'a-propos': return <AboutPage />;
    case 'contact': return <ContactPage />;
    default: return <HomePage />;
  }
}

export default function App() {
  const route = useRoute();
  const isProductPage = route.page === 'produit' && Boolean(getProduct(route.param));
  return (
    <CartProvider>
      <Header page={route.page} productHero={isProductPage} />
      <main key={route.path} className="page-enter">
        <Router route={route} />
      </main>
      {!isProductPage && <Footer />}
      <CartDrawer />
      <Toast />
      <a href={business.contact.whatsappUrl} target="_blank" rel="noreferrer" className="wa-float" aria-label="Contacter Miamy sur WhatsApp">
        <Icon name="whatsapp" size={28} />
      </a>
    </CartProvider>
  );
}
