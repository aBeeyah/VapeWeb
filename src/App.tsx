import { useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { DEMO_USER } from './data/catalog';
import { AuthPage } from './pages/AuthPage';
import { BrandsPage } from './pages/BrandsPage';
import { ClearancePage } from './pages/ClearancePage';
import { DisposablesPage } from './pages/DisposablesPage';
import { ELiquidsPage } from './pages/ELiquidsPage';
import { HomePage } from './pages/HomePage';
import { SaltNicotinePage } from './pages/SaltNicotinePage';
import { AppRoute, CartItem, Product, UserProfile } from './types';

function readRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === '/login') return 'login';
  if (hash === '/signup') return 'signup';
  if (hash === '/e-liquids') return 'e-liquids';
  if (hash === '/salt-nicotine') return 'salt-nicotine';
  if (hash === '/disposables') return 'disposables';
  if (hash === '/brands') return 'brands';
  if (hash === '/clearance') return 'clearance';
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
  const [brandsInitial, setBrandsInitial] = useState<string | null>(null);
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

  const handleSelectSection = (target: string) => {
    if (target === 'e-liquids') return navigate('e-liquids');
    if (target === 'salt-nicotine') return navigate('salt-nicotine');
    if (target === 'disposables') return navigate('disposables');
    if (target === 'brands') return navigate('brands');
    if (target === 'clearance') return navigate('clearance');
    navigate('home');
  };

  const handleSelectProduct = (product: Product, mode?: '2d' | '3d') => {
    setProductViewMode(mode ?? '2d');
    setSelectedProduct(product);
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
    setBrandsInitial(null);
  };

  const handleGoHome = () => {
    handleClearFilters();
    setAccountModalTab(null);
    setCartOpen(false);
    setSelectedProduct(null);
    navigate('home');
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
        currentRoute={route}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        cartCount={totalCartCount}
        isLoggedIn={isLoggedIn}
        user={user}
        onSearchQueryChange={(val) => {
          setSearchQuery(val);
          if (route !== 'home' && val.trim().length > 0) {
            navigate('home');
          }
        }}
        onSelectedCategoryChange={(val) => setSelectedCategory(val)}
        onSearchSubmit={() => {
          if (route !== 'home') {
            navigate('home');
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onNavigate={navigate}
        onGoHome={handleGoHome}
        onSelectSection={handleSelectSection}
        onOpenCart={() => setCartOpen(true)}
        onLogout={handleLogout}
        onOpenAccountInfo={(tab) => setAccountModalTab(tab)}
      />

      <div className="flex-1">
        {route === 'home' && (
          <HomePage
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            activeBrandFilter={activeBrandFilter}
            onClearFilters={handleClearFilters}
            onSelectBrand={(brand) => {
              setBrandsInitial(brand);
              navigate('brands');
            }}
            onSelectCategory={(target) => {
              if (target === 'all') {
                handleClearFilters();
                navigate('e-liquids');
                return;
              }
              handleSelectSection(target);
            }}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route === 'e-liquids' && (
          <ELiquidsPage
            onGoHome={handleGoHome}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'salt-nicotine' && (
          <SaltNicotinePage
            onGoHome={handleGoHome}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'disposables' && (
          <DisposablesPage
            onGoHome={handleGoHome}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'brands' && (
          <BrandsPage
            key={brandsInitial ?? 'all'}
            initialBrand={brandsInitial}
            onGoHome={handleGoHome}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'clearance' && (
          <ClearancePage
            onGoHome={handleGoHome}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}
      </div>

      <Footer onGoHome={handleGoHome} />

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
