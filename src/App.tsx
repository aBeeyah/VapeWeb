import { useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { DEMO_USER } from './data/catalog';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { AppRoute, CartItem, Product, UserProfile } from './types';

function readRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === '/login') return 'login';
  if (hash === '/signup') return 'signup';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(readRouteFromHash);
  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('zvape_age_verified') === 'true';
    } catch {
      return false;
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All categories');
  const [activeBrandFilter, setActiveBrandFilter] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productViewMode, setProductViewMode] = useState<'2d' | '3d'>('2d');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile>(DEMO_USER);
  const [accountModalTab, setAccountModalTab] = useState<
    'profile' | 'orders' | 'cancellations' | null
  >(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmAge = () => {
    setAgeVerified(true);
    try {
      sessionStorage.setItem('zvape_age_verified', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: Math.min(product.stock, i.quantity + quantity) }
            : i
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleSelectSection = (sectionId: string) => {
    if (route !== 'home') {
      navigate('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSuccess = (email: string, name?: string) => {
    setIsLoggedIn(true);
    setUser((prev) => ({
      ...prev,
      email,
      name: name || prev.name,
    }));
    navigate('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAccountModalTab(null);
    navigate('login');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All categories');
    setActiveBrandFilter(null);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (route === 'login' || route === 'signup') {
    return (
      <AuthPage
        mode={route}
        onNavigate={navigate}
        onSuccess={handleAuthSuccess}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        cartCount={totalCartCount}
        isLoggedIn={isLoggedIn}
        user={user}
        onSearchQueryChange={(val) => setSearchQuery(val)}
        onSelectedCategoryChange={(val) => setSelectedCategory(val)}
        onSearchSubmit={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigate={navigate}
        onSelectSection={handleSelectSection}
        onOpenCart={() => setCartOpen(true)}
        onLogout={handleLogout}
        onOpenAccountInfo={(tab) => setAccountModalTab(tab)}
      />

      <div className="flex-1">
        <HomePage
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          activeBrandFilter={activeBrandFilter}
          onClearFilters={handleClearFilters}
          onSelectBrand={(brand) => {
            setActiveBrandFilter(brand);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectCategory={(target) => {
            if (target === 'all') {
              handleClearFilters();
              handleSelectSection('e-liquids');
              return;
            }
            handleSelectSection(target);
          }}
          onSelectProduct={(product, mode) => {
            setProductViewMode(mode ?? '2d');
            setSelectedProduct(product);
          }}
        />
      </div>

      <Footer />

      <AgeVerificationModal isOpen={!ageVerified} onConfirm={handleConfirmAge} />

      <ProductModal
        product={selectedProduct}
        initialViewMode={productViewMode}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <AccountModal
        activeTab={accountModalTab}
        user={user}
        onClose={() => setAccountModalTab(null)}
        onSwitchTab={(tab) => setAccountModalTab(tab)}
      />
    </div>
  );
}
