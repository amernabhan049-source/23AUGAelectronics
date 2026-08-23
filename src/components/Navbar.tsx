import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Search, 
  ShoppingCart, 
  Heart, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  activeSection,
  onNavigate,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  allProducts,
  onSelectProduct,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartBouncing, setCartBouncing] = useState(false);
  const prevCartCountRef = useRef(cartCount);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger bounce animation whenever items are added to cart
  useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      setCartBouncing(true);
      const timer = setTimeout(() => setCartBouncing(false), 900);
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  // Close search suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim().length > 1 
    ? allProducts.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Shop', id: 'shop' },
    { name: 'Categories', id: 'categories' },
    { name: 'Deals', id: 'deals' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#06101e] text-slate-300 text-xs py-2 px-4 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#00d4ff]/15 text-[#00d4ff] border border-[#00d4ff]/30">
              <Sparkles className="w-3 h-3 mr-1 text-[#00d4ff]" />
              Dubai Express
            </span>
            <span className="hidden sm:inline text-slate-300">
              Same-day delivery across Dubai on orders before 4 PM • Free delivery over AED 200
            </span>
          </div>

          <div className="flex items-center space-x-5 text-slate-400">
            <button 
              onClick={() => handleNavClick('contact')}
              className="hover:text-[#00d4ff] flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#00d4ff]" />
              <span className="hidden md:inline">Downtown & Deira Showrooms</span>
              <span className="md:hidden">Dubai Stores</span>
            </button>
            <a 
              href="tel:+97143988800" 
              className="hover:text-[#00d4ff] flex items-center space-x-1.5 transition-colors hidden sm:flex"
            >
              <Phone className="w-3.5 h-3.5 text-[#00d4ff]" />
              <span>+971 4 398 8800</span>
            </a>
            <div className="flex items-center space-x-1 font-medium text-slate-300">
              <span className="text-xs">🇦🇪 AED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className={`bg-[#0a192f] text-white transition-all duration-200 border-b ${
        isScrolled ? 'shadow-xl shadow-black/30 border-slate-800 py-3' : 'border-slate-800/80 py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 md:gap-6">
            
            {/* Logo: "A ELECTRONICS" with Clean Cyan Accent */}
            <div className="flex items-center">
              <button 
                id="brand-logo-btn"
                onClick={() => handleNavClick('home')}
                className="flex items-center space-x-2.5 group text-left focus:outline-none cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] group-hover:bg-[#00d4ff] group-hover:text-[#0a192f] transition-all duration-200 shadow-sm group-hover:scale-105">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-['Outfit',sans-serif]">
                    A <span className="text-[#00d4ff] italic">ELECTRONICS</span>
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-[#00d4ff] font-semibold -mt-1">
                    Dubai • UAE
                  </span>
                </div>
              </button>
            </div>

            {/* Desktop Menu Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative cursor-pointer ${
                      isActive 
                        ? 'text-[#00d4ff] bg-white/5 font-semibold' 
                        : 'text-slate-300 hover:text-[#00d4ff] hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {link.id === 'deals' && (
                      <span className="ml-1.5 inline-flex items-center px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500 text-white animate-pulse">
                        HOT
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#00d4ff] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Search Bar */}
            <div ref={searchContainerRef} className="relative flex-1 max-w-md hidden sm:block">
              <div className="relative">
                <input
                  id="navbar-search-input"
                  type="text"
                  placeholder="Search Dubai store (e.g. iPhone, MacBook, Sony)..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  className="w-full bg-slate-800/60 text-slate-100 placeholder-slate-400 text-xs pl-10 pr-9 py-2 rounded-full border border-slate-700/80 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff] transition-all"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                {searchQuery && (
                  <button 
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs p-1 rounded"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Instant Search Dropdown */}
              {searchFocused && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-[#0a192f] border border-slate-700/90 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-2.5 border-b border-slate-800 text-[11px] font-semibold text-slate-400 flex justify-between">
                    <span>Products found for "{searchQuery}"</span>
                    <span className="text-[#00d4ff]">Click to view</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        id={`search-item-${product.id}`}
                        onClick={() => {
                          onSelectProduct(product);
                          setSearchFocused(false);
                        }}
                        className="w-full px-3 py-2.5 flex items-center space-x-3 hover:bg-slate-800/80 transition-colors text-left group cursor-pointer"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-11 h-11 object-contain rounded-lg bg-slate-900 flex-shrink-0 p-1"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-white truncate group-hover:text-[#00d4ff]">
                            {product.name}
                          </p>
                          <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                            <span className="text-[#00d4ff] font-bold">AED {product.price.toLocaleString()}</span>
                            <span>•</span>
                            <span className="truncate">{product.brand}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#00d4ff]" />
                      </button>
                    ))}
                  </div>
                  <div className="p-2.5 bg-slate-950 text-center border-t border-slate-800">
                    <button
                      onClick={() => {
                        handleNavClick('shop');
                        setSearchFocused(false);
                      }}
                      className="text-xs text-[#00d4ff] hover:underline font-semibold inline-flex items-center cursor-pointer"
                    >
                      View all matching electronics in Shop
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Icons: Wishlist, Cart & Mobile Menu Trigger */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              
              {/* Wishlist Button */}
              <button
                id="navbar-wishlist-btn"
                onClick={onOpenWishlist}
                className="relative p-2 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-0 right-0 bg-rose-500 text-white rounded-full text-[10px] font-bold w-4 h-4 flex items-center justify-center border-2 border-[#0a192f]">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button with Clean Cyan Count Badge */}
              <button
                id="navbar-cart-btn"
                onClick={onOpenCart}
                className="relative p-2 rounded-full hover:bg-slate-800 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 group"
                aria-label="Shopping Cart"
              >
                <div className="relative">
                  <ShoppingCart className="w-6 h-6 text-slate-200 group-hover:text-[#00d4ff] transition-colors" />
                  <span className={`absolute -top-1.5 -right-2 text-[10px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-[#0a192f] transition-all duration-300 ${
                    cartBouncing
                      ? 'bg-amber-400 text-[#0a192f] scale-125 ring-4 ring-amber-400/40 animate-bounce'
                      : 'bg-[#00d4ff] text-[#0a192f] scale-100'
                  }`}>
                    {cartCount}
                  </span>
                </div>
                <span className="hidden md:inline font-semibold text-xs text-slate-200 group-hover:text-white transition-colors">
                  Cart
                </span>
              </button>

              {/* Mobile Menu Button (Hamburger) */}
              <button
                id="navbar-mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-white" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mt-3 block sm:hidden">
            <div className="relative">
              <input
                id="mobile-search-input"
                type="text"
                placeholder="Search Dubai store..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-slate-800/80 text-slate-100 placeholder-slate-400 text-xs pl-9 pr-4 py-2 rounded-full border border-slate-700 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-[#06101e] px-4 pt-3 pb-6 mt-3 space-y-3 animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 pt-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    id={`mobile-nav-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                      isActive 
                        ? 'bg-[#00d4ff] text-[#0a192f] font-bold shadow-md' 
                        : 'bg-slate-900/80 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.id === 'deals' && (
                      <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        HOT
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-2 text-xs text-slate-400">
              <div className="flex items-center space-x-2 text-slate-300 py-1">
                <MapPin className="w-4 h-4 text-[#00d4ff]" />
                <span>Showrooms: Downtown Dubai, Deira City Centre & MOE</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300 py-1">
                <Phone className="w-4 h-4 text-[#00d4ff]" />
                <span>Support: +971 4 398 8800 (10 AM - 12 AM)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
