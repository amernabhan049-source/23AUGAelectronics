import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  Smartphone,
  Laptop,
  Watch,
  Zap, 
  Flame, 
  Star,
  ChevronLeft,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { Product } from '../types';

interface HeroBannerProps {
  onShopClick: (category?: string) => void;
  onDealsClick: () => void;
  onSelectProduct: (product: Product) => void;
  featuredProducts: Product[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onShopClick,
  onDealsClick,
  onSelectProduct,
  featuredProducts,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: 'OFFICIAL UAE DISTRIBUTOR',
      highlightTag: 'Flagship Edition',
      productName: 'Apple iPhone 16 Pro Max',
      subtitle: 'A18 Pro Chip, 48MP Fusion Camera, Grade 5 Titanium finish with 2-Year UAE Warranty.',
      productId: 'prod-1',
      price: 4999,
      originalPrice: 5499,
      tag: 'Save AED 500',
    },
    {
      badge: 'PRO NOISE CANCELLING',
      highlightTag: 'Studio Sound',
      productName: 'Sony WH-1000XM5 Wireless',
      subtitle: 'Industry-leading noise cancellation engineered for flights, workspaces & daily Dubai commutes.',
      productId: 'prod-2',
      price: 1149,
      originalPrice: 1499,
      tag: '23% OFF Deal',
    },
    {
      badge: 'ULTRA PERFORMANCE',
      highlightTag: 'Pro Creator',
      productName: 'MacBook Pro 16" M3 Max',
      subtitle: 'Liquid Retina XDR display, 36GB Unified Memory, and up to 22 hours battery life in Space Black.',
      productId: 'prod-3',
      price: 13299,
      originalPrice: 14599,
      tag: 'VIP 2-Hour Courier',
    },
    {
      badge: 'RUGGED ADVENTURE',
      highlightTag: 'Next-Gen Wearable',
      productName: 'Apple Watch Ultra 2 Titanium',
      subtitle: '3000 nits Retina display, precision dual-frequency GPS, and 100m water resistance.',
      productId: 'prod-11',
      price: 2999,
      originalPrice: 3399,
      tag: 'Ready in Stock',
    },
  ];

  const categoryCards = [
    {
      id: 'phones',
      slug: 'phones',
      name: 'Phones',
      description: 'iPhones, Galaxy & Pixels',
      icon: Smartphone,
      count: '42+ Models',
    },
    {
      id: 'laptops',
      slug: 'laptops',
      name: 'Laptops',
      description: 'MacBooks, ROG & Rigs',
      icon: Laptop,
      count: '38+ Models',
    },
    {
      id: 'audio',
      slug: 'audio',
      name: 'Audio',
      description: 'Sony, Bose & AirPods',
      icon: Headphones,
      count: '29+ Models',
    },
    {
      id: 'wearables',
      slug: 'wearables',
      name: 'Wearables',
      description: 'Apple & Galaxy Watch',
      icon: Watch,
      count: '26+ Models',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[currentSlide];
  const featuredItem = featuredProducts.find((p) => p.id === activeSlide.productId) || featuredProducts[0];

  return (
    <section id="hero-banner" className="relative w-full overflow-hidden bg-[#0a192f] text-white">
      {/* Ambient Tech Lighting & Glow Effects */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#00d4ff]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 relative z-10">
        
        {/* Main Hero Header & Featured Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#00d4ff]" />
              <span>{activeSlide.badge}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-ping ml-1" />
            </div>

            {/* Main Headline & Subline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight sm:leading-tight lg:leading-[1.1] font-['Outfit',sans-serif]">
                <span>Dubai’s smart</span> <br className="hidden sm:inline" />
                <span className="text-[#00d4ff]"> electronics store</span>
              </h1>
              
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Discover authentic TDRA-certified smartphones, pro laptops, studio audio, and next-gen wearables with 3-hour same-day delivery across Dubai and official Gulf warranties.
              </p>
            </div>

            {/* Live Featured Preview Strip */}
            {featuredItem && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <div className="bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-xl flex items-center space-x-3">
                  <span className="text-xs text-slate-400 font-medium">{activeSlide.highlightTag}:</span>
                  <span className="text-sm font-bold text-white truncate max-w-[170px] sm:max-w-none">{activeSlide.productName}</span>
                  <span className="text-sm font-black text-[#00d4ff]">AED {activeSlide.price.toLocaleString()}</span>
                </div>
                <div className="bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold px-3 py-2 rounded-xl flex items-center space-x-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  <span>{activeSlide.tag}</span>
                </div>
              </div>
            )}

            {/* CTAs: Bright Yellow "Shop now" Main CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-shop-now-btn"
                onClick={() => onShopClick('all')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-[#0a192f] font-black text-base shadow-xl shadow-amber-400/25 ring-2 ring-amber-400/30 flex items-center justify-center space-x-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-[#0a192f]" />
                <span>Shop now</span>
                <ArrowRight className="w-4 h-4 text-[#0a192f] stroke-[2.5]" />
              </button>

              <button
                id="hero-deals-btn"
                onClick={onDealsClick}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-[#00d4ff]/60 text-slate-200 hover:text-[#00d4ff] font-bold text-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Zap className="w-4 h-4 text-[#00d4ff]" />
                <span>View Flash Deals</span>
              </button>
            </div>

            {/* Slide Navigation Indicator Dots */}
            <div className="flex items-center justify-center lg:justify-start space-x-2 pt-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  id={`hero-slide-dot-${index}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlide === index ? 'w-8 bg-[#00d4ff]' : 'w-2 bg-slate-700 hover:bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Featured Product Interactive Card Showcase */}
          {featuredItem && (
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-2xl shadow-black/80 group">
                
                {/* Top Card Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs font-semibold rounded-full flex items-center">
                    <Zap className="w-3 h-3 mr-1 text-[#00d4ff]" />
                    {featuredItem.badge || 'Featured in Dubai'}
                  </span>
                  <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold bg-slate-950/60 px-2.5 py-1 rounded-full border border-slate-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{featuredItem.rating}</span>
                    <span className="text-slate-400 font-normal">({featuredItem.reviewCount})</span>
                  </div>
                </div>

                {/* Product Image Showcase */}
                <div 
                  className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden bg-slate-950/70 flex items-center justify-center p-4 cursor-pointer group/img"
                  onClick={() => onSelectProduct(featuredItem)}
                >
                  <img
                    src={featuredItem.image}
                    alt={featuredItem.name}
                    className="max-h-full max-w-full object-contain transform group-hover/img:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <span className="bg-[#00d4ff] text-[#0a192f] text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                      Quick View Specs
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="mt-5 space-y-3">
                  <div>
                    <span className="text-xs font-medium text-[#00d4ff] uppercase tracking-wider">
                      {featuredItem.brand}
                    </span>
                    <h3 
                      onClick={() => onSelectProduct(featuredItem)}
                      className="text-base font-bold text-white line-clamp-1 hover:text-[#00d4ff] cursor-pointer transition-colors"
                    >
                      {featuredItem.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                    <div>
                      <div className="text-2xl font-black text-white font-['Outfit',sans-serif]">
                        AED {featuredItem.price.toLocaleString()}
                      </div>
                      <span className="text-[11px] text-slate-400">VAT Included • Official UAE Warranty</span>
                    </div>

                    <button
                      id="hero-card-view-btn"
                      onClick={() => onSelectProduct(featuredItem)}
                      className="px-4 py-2 bg-[#00d4ff] hover:bg-[#38bdf8] text-[#0a192f] text-xs font-bold rounded-xl transition-all shadow-md shadow-[#00d4ff]/20 cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* Slide Controls Buttons */}
                <button
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                  className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/95 border border-slate-700 text-slate-300 hover:text-[#00d4ff] flex items-center justify-center shadow-lg hover:scale-110 transition-all cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                  className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/95 border border-slate-700 text-slate-300 hover:text-[#00d4ff] flex items-center justify-center shadow-lg hover:scale-110 transition-all cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* “Shop by category” row of four cards with icons: Phones, Laptops, Audio, Wearables */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#00d4ff] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] inline-block" />
                <span>QUICK NAVIGATION</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                Shop by category
              </h2>
            </div>
            <button
              onClick={() => onShopClick('all')}
              className="text-xs sm:text-sm font-bold text-slate-400 hover:text-[#00d4ff] flex items-center space-x-1 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Explore all departments</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00d4ff]" />
            </button>
          </div>

          {/* 4 Cards Grid: Phones, Laptops, Audio, Wearables */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {categoryCards.map((cat) => {
              const IconComp = cat.icon;
              return (
                <button
                  key={cat.id}
                  id={`hero-category-${cat.slug}`}
                  onClick={() => onShopClick(cat.slug)}
                  className="group relative bg-[#071324] sm:bg-[#0c1f38] hover:bg-[#0e2442] border border-slate-800 hover:border-[#00d4ff] rounded-2xl p-4 sm:p-5 text-left transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-[#00d4ff]/10 flex flex-col justify-between cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[#00d4ff] flex items-center justify-center group-hover:bg-[#00d4ff] group-hover:text-[#0a192f] transition-all duration-200">
                      <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
                      {cat.count}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00d4ff] transition-colors font-['Outfit',sans-serif]">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1 group-hover:text-slate-300">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-[#00d4ff]">
                    <span>Shop category</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Value Propositions / Trust Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
          <div className="bg-slate-900/50 border border-slate-800/80 p-3.5 rounded-xl flex items-center space-x-3 hover:border-slate-700 transition-colors">
            <div className="p-2 rounded-lg bg-[#00d4ff]/10 text-[#00d4ff] flex-shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Same-Day Dubai Delivery</h4>
              <p className="text-[11px] text-slate-400">Order by 4 PM for 3h express courier.</p>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 p-3.5 rounded-xl flex items-center space-x-3 hover:border-slate-700 transition-colors">
            <div className="p-2 rounded-lg bg-[#00d4ff]/10 text-[#00d4ff] flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">100% Genuine UAE Warranty</h4>
              <p className="text-[11px] text-slate-400">TDRA & official brand certificates.</p>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 p-3.5 rounded-xl flex items-center space-x-3 hover:border-slate-700 transition-colors">
            <div className="p-2 rounded-lg bg-[#00d4ff]/10 text-[#00d4ff] flex-shrink-0">
              <RotateCcw className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">14-Day Easy Returns</h4>
              <p className="text-[11px] text-slate-400">Direct returns in any of 4 showrooms.</p>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/80 p-3.5 rounded-xl flex items-center space-x-3 hover:border-slate-700 transition-colors">
            <div className="p-2 rounded-lg bg-[#00d4ff]/10 text-[#00d4ff] flex-shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">24/7 Dubai Tech Support</h4>
              <p className="text-[11px] text-slate-400">English & Arabic WhatsApp assistance.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
