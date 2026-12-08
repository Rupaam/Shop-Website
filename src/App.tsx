/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AllProductsSection } from './components/AllProductsSection';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { CartCheckoutPage } from './components/CartCheckoutPage';
import { CategoryStrip } from './components/CategoryStrip';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PrivacyModal, TrackOrderModal } from './components/InfoModals';
import { ProductCard } from './components/ProductCard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { TrustAndContact } from './components/TrustAndContact';
import { WinterBanner } from './components/WinterBanner';
import { CATEGORIES, PRODUCTS, SAMPLE_ORDERS } from './data/products';
import { TRANSLATIONS, type Language } from './data/translations';
import {
  filterAndSortProducts,
  getProductById,
  parseStoredCart,
  parseStoredOrders,
  type CartItem,
  type CategorySlug,
  type OrderRecord,
  type Product,
  type SortOption,
} from './utils/shopLogic';

const DEFAULT_TITLE = 'Treasure Hunt — Menswear & Clothing Store in Tangail, Bangladesh';
const CART_STORAGE_KEY = 'treasure_hunt_cart_v1';
const ORDERS_STORAGE_KEY = 'treasure_hunt_orders_v1';

interface RouteState {
  productId: string | null;
  checkout: boolean;
}

function getRouteFromHash(): RouteState {
  if (typeof window === 'undefined') return { productId: null, checkout: false };
  const hash = window.location.hash;
  if (hash === '#checkout' || hash === '#cart') {
    return { productId: null, checkout: true };
  }
  const match = hash.match(/^#product\/([a-zA-Z0-9_-]+)$/);
  return { productId: match ? match[1] : null, checkout: false };
}

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

function loadInitialOrders(): OrderRecord[] {
  if (typeof window === 'undefined') return SAMPLE_ORDERS;
  try {
    return parseStoredOrders(window.localStorage.getItem(ORDERS_STORAGE_KEY), SAMPLE_ORDERS);
  } catch {
    return SAMPLE_ORDERS;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [route, setRoute] = useState<RouteState>(getRouteFromHash);
  const [trackOpen, setTrackOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>(loadInitialOrders);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  const activeProduct = useMemo(
    () => (route.productId ? getProductById(PRODUCTS, route.productId) : null),
    [route.productId],
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [orders]);

  useEffect(() => {
    if (route.checkout) {
      document.title = 'Cart & WhatsApp Checkout — Treasure Hunt';
    } else if (activeProduct) {
      document.title = `${activeProduct.name} — Treasure Hunt`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeProduct, route.checkout]);

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNew).slice(0, 6),
    [],
  );

  const filteredAllProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [activeCategory, searchQuery, sortBy],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  };

  const openProductDetail = (product: Product) => {
    setCartOpen(false);
    setRoute({ productId: product.id, checkout: false });
    window.history.pushState(null, '', `#product/${product.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCheckoutPage = () => {
    setCartOpen(false);
    setToastMsg(null);
    setRoute({ productId: null, checkout: true });
    window.history.pushState(null, '', '#checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeToSection = (sectionId?: string, category?: CategorySlug | 'all') => {
    if (category) {
      setActiveCategory(category);
    }
    setRoute({ productId: null, checkout: false });
    if (
      window.location.hash.startsWith('#product/') ||
      window.location.hash === '#checkout' ||
      window.location.hash === '#cart'
    ) {
      window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#top');
    }
    if (sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToAllProducts = (category?: CategorySlug | 'all') => {
    navigateHomeToSection('all-products', category);
  };

  const addItemToCart = (
    product: Product,
    size: string,
    color: string,
    quantity = 1,
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.color === color,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          imageFocusClass: product.imageFocusClass,
          size,
          color,
          quantity,
        },
      ];
    });
  };

  const handleQuickBuyNow = (product: Product) => {
    const defaultSize = product.sizes[0] ?? 'M';
    const defaultColor = product.colors[0]?.name ?? 'Default';
    addItemToCart(product, defaultSize, defaultColor, 1);
    openCheckoutPage();
  };

  const handleModalAddToCart = (
    product: Product,
    size: string,
    color: string,
    quantity: number,
  ) => {
    addItemToCart(product, size, color, quantity);
    showToast(`${product.name} — ${t.product.addedToast}`);
  };

  const handleModalBuyNow = (
    product: Product,
    size: string,
    color: string,
    quantity: number,
  ) => {
    addItemToCart(product, size, color, quantity);
    openCheckoutPage();
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* 1. Announcement Bar & 2. Sticky Header */}
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
        cartCount={cartCount}
        onOpenCart={() => {
          setToastMsg(null);
          setCartOpen(true);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => scrollToAllProducts('all')}
        onNavigateHome={(sectionId) => navigateHomeToSection(sectionId)}
      />

      <main className="flex-1">
        {route.checkout ? (
          <CartCheckoutPage
            t={t}
            lang={lang}
            items={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCart([])}
            onBackToShop={() => navigateHomeToSection('all-products')}
            onOrderCreated={(record) => setOrders((prev) => [record, ...prev])}
            onOpenTrackOrder={() => setTrackOpen(true)}
          />
        ) : activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            t={t}
            lang={lang}
            onBackHome={(cat) =>
              cat ? scrollToAllProducts(cat) : navigateHomeToSection('top')
            }
            onSelectProduct={openProductDetail}
            onAddToCart={handleModalAddToCart}
            onBuyNow={handleModalBuyNow}
          />
        ) : (
          <>
            {/* 3. Hero Banner */}
            <HeroSection t={t} />

        {/* 4. Shop by Category Strip */}
        <CategoryStrip
          t={t}
          lang={lang}
          onSelectCategory={(slug) => scrollToAllProducts(slug)}
        />

        {/* 5. New Arrivals Section */}
        <section
          id="new-arrivals"
          className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50 border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-7">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36] tracking-tight">
                  {t.newArrivals}
                </h2>
                <p className="mt-1 text-sm sm:text-base text-slate-600">
                  {t.newArrivalsSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSortBy('newest');
                  scrollToAllProducts('all');
                }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D3B2E] hover:text-[#0F1E36] whitespace-nowrap shrink-0"
              >
                <span>{t.viewAll}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {newArrivals.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  t={t}
                  lang={lang}
                  onSelectProduct={openProductDetail}
                  onBuyNow={handleQuickBuyNow}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Winter Collection Highlight Banner */}
        <WinterBanner
          t={t}
          onExploreWinter={() => scrollToAllProducts('winter-jackets')}
        />

        {/* 7. Dedicated Section for EACH Category */}
        {CATEGORIES.map((category, idx) => {
          const catProducts = PRODUCTS.filter(
            (p) => p.category === category.slug,
          ).slice(0, 4);
          const catLabel =
            lang === 'bn' ? category.labelBn : category.labelEn;
          const altBg = idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white';

          return (
            <section
              key={category.slug}
              id={`category-${category.slug}`}
              className={`py-10 sm:py-14 px-4 sm:px-6 border-t border-slate-100 ${altBg}`}
            >
              <div className="max-w-7xl mx-auto">
                <div className="flex items-end justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F1E36] tracking-tight">
                      {catLabel}
                    </h2>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                      {lang === 'bn' ? category.shortDescBn : category.shortDescEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToAllProducts(category.slug)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D3B2E] hover:text-[#0F1E36] whitespace-nowrap shrink-0"
                  >
                    <span>{t.viewAll}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                  {catProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      t={t}
                      lang={lang}
                      onSelectProduct={openProductDetail}
                      onBuyNow={handleQuickBuyNow}
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* 8. All Products Grid with Category Filter Tabs */}
        <AllProductsSection
          t={t}
          lang={lang}
          products={filteredAllProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={() => {
            setActiveCategory('all');
            setSearchQuery('');
            setSortBy('featured');
          }}
          onSelectProduct={openProductDetail}
          onBuyNow={handleQuickBuyNow}
        />

        {/* 9. Trust Strip & 10. Have a question? Message us */}
        <TrustAndContact t={t} lang={lang} />
          </>
        )}
      </main>

      {/* 11. Footer */}
      <Footer
        t={t}
        lang={lang}
        onOpenTrackOrder={() => setTrackOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      {/* Interactive Modals & Drawers */}

      <CartCheckoutDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        t={t}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderCreated={(record) => setOrders((prev) => [record, ...prev])}
        onProceedToCheckout={openCheckoutPage}
      />

      <TrackOrderModal
        open={trackOpen}
        onClose={() => setTrackOpen(false)}
        t={t}
        orders={orders}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <FloatingWhatsApp liftOnMobile={Boolean(activeProduct)} />

      {/* Lightweight Add-to-Cart Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-40 pointer-events-none px-4 py-2.5 rounded-lg bg-[#0F1E36] text-white text-xs sm:text-sm font-medium shadow-lg border border-[#D4AF37]/40"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
