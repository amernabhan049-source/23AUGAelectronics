import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Clock, 
  ShoppingCart, 
  Heart, 
  Eye, 
  Star, 
  Check, 
  Sparkles,
  Zap
} from 'lucide-react';
import { Product } from '../types';

interface FlashDealsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  onSelectProduct: (product: Product) => void;
}

export const FlashDeals: React.FC<FlashDealsProps> = ({
  products,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
}) => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 19,
  });

  const [addedIds, setAddedIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProducts = products.filter((p) => p.isFlashDeal).slice(0, 4);

  const handleAddWithFeedback = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  return (
    <section id="deals" className="py-14 bg-[#0a192f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Countdown Timer */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-slate-800 gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-[#00d4ff]" />
              <span>LIMITED DUBAI FLASH OFFERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit',sans-serif]">
              Deals of the Day
            </h2>
            <p className="text-sm text-slate-400">
              Hand-picked electronics at reduced AED prices. Stock updates live from our Dubai distribution hub.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl px-5 py-3 flex items-center space-x-4 shadow-xl self-start md:self-auto">
            <div className="flex items-center space-x-2 text-[#00d4ff] text-xs font-bold uppercase">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Ends In:</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex flex-col items-center">
                <span className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-white font-black text-lg flex items-center justify-center font-['Outfit',sans-serif]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">Hours</span>
              </div>
              <span className="text-slate-600 font-bold text-lg mb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-white font-black text-lg flex items-center justify-center font-['Outfit',sans-serif]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">Mins</span>
              </div>
              <span className="text-slate-600 font-bold text-lg mb-4">:</span>
              <div className="flex flex-col items-center">
                <span className="w-10 h-10 rounded-xl bg-[#00d4ff] text-[#0a192f] font-black text-lg flex items-center justify-center font-['Outfit',sans-serif] shadow-lg shadow-[#00d4ff]/20">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-[#00d4ff] mt-1 uppercase font-bold">Secs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Deals Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {dealProducts.map((product) => {
            const isAdded = addedIds.includes(product.id);
            const wish = isWishlisted(product.id);
            const savings = (product.originalPrice || product.price * 1.15) - product.price;
            const claimedPct = Math.min(92, Math.max(45, 100 - product.stockCount * 4));

            return (
              <div
                key={product.id}
                id={`deal-card-${product.id}`}
                onClick={() => onSelectProduct(product)}
                className="group relative bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-[#00d4ff]/60 hover:shadow-2xl hover:shadow-cyan-950/40 transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Top Badges & Wishlist */}
                <div className="relative p-4 pb-0 flex items-center justify-between z-10">
                  <div className="flex flex-col space-y-1">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
                      {product.discountPercent}% OFF
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400">
                      Save AED {savings.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    className={`p-2 rounded-xl border transition-colors ${
                      wish
                        ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                    title={wish ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`w-4 h-4 ${wish ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Product Image */}
                <div className="relative h-48 sm:h-52 w-full p-4 flex items-center justify-center bg-slate-950/50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center space-x-1 shadow-lg border border-slate-700">
                      <Eye className="w-3.5 h-3.5 text-[#00d4ff]" />
                      <span>Quick View</span>
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#00d4ff] font-bold uppercase tracking-wider">{product.brand}</span>
                      <div className="flex items-center space-x-1 text-amber-400 text-xs font-semibold">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-white line-clamp-2 group-hover:text-[#00d4ff] transition-colors leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  {/* Stock claimed progress */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Claimed: {claimedPct}%</span>
                      <span className="text-rose-400 font-semibold">{product.stockCount} units left</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00d4ff] to-blue-500 rounded-full"
                        style={{ width: `${claimedPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Price & Action Button */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-lg font-extrabold text-white font-['Outfit',sans-serif]">
                        AED {product.price.toLocaleString()}
                      </div>
                      {product.originalPrice && (
                        <div className="text-xs text-slate-500 line-through -mt-0.5">
                          AED {product.originalPrice.toLocaleString()}
                        </div>
                      )}
                    </div>

                    <button
                      id={`add-deal-btn-${product.id}`}
                      onClick={(e) => handleAddWithFeedback(product, e)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-md cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#00d4ff] hover:bg-[#38bdf8] text-[#0a192f] shadow-[#00d4ff]/20 active:scale-95'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
