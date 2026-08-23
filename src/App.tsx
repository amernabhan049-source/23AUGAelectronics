/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { FlashDeals } from './components/FlashDeals';
import { ProductCatalog } from './components/ProductCatalog';
import { WhyShopWithUs } from './components/WhyShopWithUs';
import { DealsOfTheWeekBanner } from './components/DealsOfTheWeekBanner';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';

import { PRODUCTS, CATEGORIES, FEATURED_PRODUCTS } from './data/mockData';
import { CartItem, Product } from './types';

export default function App() {
  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // Apple iPhone 16 Pro Max
      quantity: 1,
      selectedColor: 'Desert Titanium',
    },
    {
      product: PRODUCTS[1], // Sony WH-1000XM5
      quantity: 1,
      selectedColor: 'Midnight Black',
    }
  ]);

  const [wishlistIds, setWishlistIds] = useState<string[]>([PRODUCTS[3].id]); // PS5 Pro in initial wishlist

  // Active View / Section
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | undefined>(undefined);
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Date.now().toString();
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [...prev.slice(-3), newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1, selectedColor?: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor }];
      }
    });

    addToast({
      type: 'cart',
      title: 'Added to Dubai Cart',
      subtitle: `${product.name} (Qty: ${quantity})`,
      product,
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const isSaved = prev.includes(product.id);
      if (isSaved) {
        addToast({
          type: 'info',
          title: 'Removed from Wishlist',
          subtitle: product.name,
        });
        return prev.filter((id) => id !== product.id);
      } else {
        addToast({
          type: 'wishlist',
          title: 'Saved to Wishlist',
          subtitle: product.name,
          product,
        });
        return [...prev, product.id];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // Navigation handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'shop') {
      const elem = document.getElementById('shop');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'categories') {
      const elem = document.getElementById('categories');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'featured') {
      const elem = document.getElementById('featured-products');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'deals') {
      const elem = document.getElementById('deals');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'about') {
      const elem = document.getElementById('about');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'contact') {
      const elem = document.getElementById('contact');
      elem?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (slug: string) => {
    setSelectedCategory(slug);
    const shopElem = document.getElementById('shop');
    shopElem?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProceedToCheckout = (promo?: string, discount?: number) => {
    setAppliedPromo(promo);
    setAppliedDiscount(discount || 0);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Sticky Top Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) {
            const shopElem = document.getElementById('shop');
            shopElem?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        allProducts={PRODUCTS}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Banner Slider */}
        <section id="home">
          <HeroBanner
            featuredProducts={PRODUCTS}
            onShopClick={(cat) => handleSelectCategory(cat || 'all')}
            onDealsClick={() => handleNavigate('deals')}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        </section>

        {/* Categories Showcase Grid */}
        <CategoryGrid
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Featured Products Showcase (8 Key Tech Cards) */}
        <FeaturedProducts
          products={FEATURED_PRODUCTS}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={isWishlisted}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onViewAllClick={() => handleNavigate('shop')}
        />

        {/* Flash Deals / Hot Daily Offers */}
        <FlashDeals
          products={PRODUCTS}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={isWishlisted}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        {/* Full Shop Catalog with Filters & Search */}
        <ProductCatalog
          products={PRODUCTS}
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={isWishlisted}
          onSelectProduct={(p) => setSelectedProduct(p)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Why Shop With Us - 5 Icon Value Strip */}
        <WhyShopWithUs />

        {/* Deals of the Week - Colourful High-Impact Banner */}
        <DealsOfTheWeekBanner
          onDealsClick={() => handleNavigate('deals')}
        />

        {/* About Section (Dubai Tech Experience) */}
        <AboutSection />

        {/* Contact & Dubai Showrooms Locator */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />

      {/* Modals and Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty, color) => handleAddToCart(p, qty, color)}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? isWishlisted(selectedProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        promoCode={appliedPromo}
        discountAmount={appliedDiscount}
        onOrderSuccess={handleOrderSuccess}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onRemoveFromWishlist={(id) => setWishlistIds((prev) => prev.filter((i) => i !== id))}
        onClearWishlist={() => setWishlistIds([])}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Toast Feedback Messages */}
      <ToastContainer
        toasts={toasts}
        onDismiss={removeToast}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </div>
  );
}
