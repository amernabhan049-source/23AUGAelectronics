import React from 'react';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Eye, 
  Sparkles, 
  ArrowRight, 
  Check,
  Zap
} from 'lucide-react';
import { Product } from '../types';

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  onSelectProduct: (product: Product) => void;
  onViewAllClick?: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
  onViewAllClick,
}) => {
  const [addedIds, setAddedIds] = React.useState<string[]>([]);

  const handleAddWithFeedback = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };
  return (
    <section id="featured-products" className="py-12 sm:py-16 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0a192f] text-[#00d4ff] text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#00d4ff]" />
              <span>HANDPICKED TECH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a192f] font-['Outfit',sans-serif] tracking-tight">
              Featured products
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-xl">
              Dubai’s most sought-after flagship electronics with official UAE warranty and 3-hour same-day express delivery.
            </p>
          </div>

          {onViewAllClick && (
            <button
              onClick={onViewAllClick}
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-[#0a192f] hover:text-[#00d4ff] transition-colors cursor-pointer self-start sm:self-auto group"
            >
              <span>Explore All Catalog</span>
              <ArrowRight className="w-4 h-4 text-[#00d4ff] transform group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>

        {/* 8 Product Cards Grid: Stack 1 or 2 per row on mobile, 4 on desktop */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.slice(0, 8).map((product) => {
            const wish = isWishlisted(product.id);
            const isSaleCard = product.isSale || product.badge === 'Sale';
            const isAdded = addedIds.includes(product.id);

            return (
              <div
                key={product.id}
                id={`featured-card-${product.id}`}
                className="group relative bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
              >
                {/* Card Top: Badges & Wishlist */}
                <div className="relative p-4 sm:p-5 pb-0 flex flex-col flex-1">
                  
                  {/* Top Badges Strip */}
                  <div className="flex items-center justify-between gap-2 mb-2 z-10">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {/* Small Red "Sale" Badge */}
                      {isSaleCard ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black tracking-wider uppercase bg-rose-600 text-white shadow-sm shadow-rose-600/30">
                          Sale
                        </span>
                      ) : product.badge ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-[#0a192f] border border-slate-200">
                          {product.badge}
                        </span>
                      ) : null}

                      {product.discountPercent && product.discountPercent > 0 && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          -{product.discountPercent}%
                        </span>
                      )}
                    </div>

                    {/* Wishlist Toggle Button */}
                    <button
                      id={`featured-wishlist-btn-${product.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        wish
                          ? 'bg-rose-50 text-rose-500 border border-rose-200'
                          : 'bg-slate-50 text-slate-400 hover:text-rose-500 hover:bg-rose-50 border border-slate-100'
                      }`}
                      aria-label="Add to wishlist"
                      title={wish ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart className={`w-4 h-4 ${wish ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Product Image Stage */}
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="relative w-full h-44 sm:h-48 rounded-xl sm:rounded-2xl bg-slate-50/80 p-3 flex items-center justify-center cursor-pointer overflow-hidden border border-slate-100 group-hover:border-[#00d4ff]/40 transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain transform group-hover:scale-108 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    {/* Quick View Floating Action Overlay */}
                    <div className="absolute inset-0 bg-[#0a192f]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3.5 py-1.5 rounded-xl bg-white text-[#0a192f] text-xs font-bold shadow-lg flex items-center space-x-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Eye className="w-3.5 h-3.5 text-[#0a192f]" />
                        <span>Quick Specs</span>
                      </span>
                    </div>
                  </div>

                  {/* Product Information Details */}
                  <div className="mt-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand & Stock Status */}
                      <div className="flex items-center justify-between text-[11px] mb-0.5">
                        <span className="font-bold text-[#0a192f] uppercase tracking-wider text-[10px]">
                          {product.brand}
                        </span>
                        <span className="text-emerald-600 font-semibold flex items-center space-x-0.5 text-[10px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                          <span>In Stock ({product.stockCount})</span>
                        </span>
                      </div>

                      {/* Product Name */}
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 hover:text-[#0a192f] cursor-pointer transition-colors leading-snug"
                        title={product.name}
                      >
                        {product.name}
                      </h3>

                      {/* One-line Spec */}
                      <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1 mt-1 font-medium">
                        {product.shortSpec || Object.entries(product.specs).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(' • ')}
                      </p>
                    </div>

                    {/* Rating & Reviews */}
                    <div className="flex items-center space-x-1.5 pt-1">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-slate-800">{product.rating.toFixed(1)}</span>
                      <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Price & Add To Cart Button */}
                <div className="p-4 sm:p-5 pt-3 border-t border-slate-100 bg-slate-50/40 mt-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 leading-none">Price</div>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-base sm:text-lg font-black text-[#0a192f] font-['Outfit',sans-serif]">
                        AED {product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[11px] text-slate-400 line-through">
                          {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add To Cart Button */}
                  <button
                    id={`featured-add-cart-btn-${product.id}`}
                    onClick={(e) => handleAddWithFeedback(product, e)}
                    className={`px-3 sm:px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0 ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0a192f] hover:bg-slate-800 active:bg-slate-950 text-white'
                    }`}
                    title={`Add ${product.name} to cart`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span className="font-semibold">Added!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-3.5 h-3.5 text-[#00d4ff]" />
                        <span className="font-semibold">Add to cart</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
