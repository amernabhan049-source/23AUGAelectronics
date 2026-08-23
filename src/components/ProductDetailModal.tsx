import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Check, 
  Sparkles, 
  Share2, 
  MessageCircle,
  Clock,
  MapPin
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedColor?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenCheckoutDirect?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onOpenCheckoutDirect,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'features' | 'specs' | 'delivery'>('features');
  const [copiedLink, setCopiedLink] = useState(false);

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hi A Electronics Dubai, I am interested in ${product.name} (AED ${product.price}). Is this in stock at your Downtown Dubai showroom?`);
    window.open(`https://wa.me/97143988800?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        id="product-detail-modal"
        className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#0a192f] uppercase tracking-wider">{product.brand}</span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-medium">{product.warranty}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl text-slate-400 hover:text-[#0a192f] hover:bg-slate-200/60 transition-colors text-xs flex items-center space-x-1 cursor-pointer"
              title="Share product"
            >
              <Share2 className="w-4 h-4" />
              {copiedLink && <span className="text-[11px] text-emerald-600 font-bold">Copied!</span>}
            </button>
            <button
              id="close-product-modal-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-[#0a192f] hover:bg-slate-200/60 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Image Gallery */}
            <div className="md:col-span-6 space-y-4">
              <div className="h-72 sm:h-80 w-full bg-slate-50/80 rounded-2xl p-6 flex items-center justify-center border border-slate-100 relative overflow-hidden">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                  referrerPolicy="no-referrer"
                />
                {product.discountPercent && (
                  <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-md">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center space-x-3 overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-16 rounded-xl border-2 p-1.5 flex-shrink-0 bg-slate-50 overflow-hidden transition-all cursor-pointer ${
                        selectedImage === img ? 'border-[#00d4ff] shadow-md ring-2 ring-[#00d4ff]/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}

              {/* Dubai Trust Checklist */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start space-x-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-[#0a192f]">100% Genuine</h5>
                    <p className="text-[10px] text-slate-500">Official UAE TDRA item</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start space-x-2.5">
                  <Truck className="w-4 h-4 text-[#00d4ff] mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-[#0a192f]">Dubai Same-Day</h5>
                    <p className="text-[10px] text-slate-500">3-hour courier available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Product Details & Actions */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-[#0a192f] font-['Outfit',sans-serif] leading-tight">
                  {product.name}
                </h1>
                
                <div className="flex items-center space-x-3 mt-2">
                  <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-slate-500 font-normal">({product.reviewCount} reviews)</span>
                  </div>
                  <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    In Stock ({product.stockCount} left)
                  </span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 bg-[#0a192f] text-white rounded-2xl flex items-center justify-between border border-slate-800">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                    AED {product.price.toLocaleString()}
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    {product.originalPrice && (
                      <span className="line-through text-slate-500">AED {product.originalPrice.toLocaleString()}</span>
                    )}
                    <span>• 5% UAE VAT Included</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#00d4ff] font-semibold block">Installments Available</span>
                  <span className="text-xs font-bold text-white">4 x AED {(product.price / 4).toFixed(0)} with Tabby</span>
                </div>
              </div>

              {/* Colors selection if available */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    Select Color / Edition: <span className="text-[#0a192f] font-semibold">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                          selectedColor === c
                            ? 'bg-[#0a192f] text-[#00d4ff] border-[#0a192f] font-bold shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 text-slate-600 hover:bg-slate-200 font-bold transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 text-sm font-black text-slate-900 min-w-[2rem] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                      className="px-3 py-2 text-slate-600 hover:bg-slate-200 font-bold transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    id="modal-add-cart-btn"
                    onClick={handleAddToCart}
                    className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md cursor-pointer ${
                      added
                        ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                        : 'bg-[#0a192f] hover:bg-slate-800 text-white active:scale-98'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 text-[#00d4ff]" />
                        <span>Add to Cart (AED {(product.price * quantity).toLocaleString()})</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'bg-rose-50 border-rose-200 text-rose-600'
                        : 'border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-slate-50'
                    }`}
                    title="Save to Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Direct WhatsApp Inquire button */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-2.5 px-4 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Ask Dubai Showroom on WhatsApp (+971 4 398 8800)</span>
                </button>
              </div>

              {/* Tabs for Features, Specs, Delivery */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex border-b border-slate-200 space-x-4">
                  <button
                    onClick={() => setActiveTab('features')}
                    className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
                      activeTab === 'features' ? 'text-[#0a192f]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Key Features
                    {activeTab === 'features' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] rounded-full" />}
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
                      activeTab === 'specs' ? 'text-[#0a192f]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Specifications
                    {activeTab === 'specs' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] rounded-full" />}
                  </button>
                  <button
                    onClick={() => setActiveTab('delivery')}
                    className={`pb-2 text-xs font-bold transition-all relative cursor-pointer ${
                      activeTab === 'delivery' ? 'text-[#0a192f]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Dubai Pickup & Shipping
                    {activeTab === 'delivery' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] rounded-full" />}
                  </button>
                </div>

                <div className="pt-3 text-xs text-slate-600">
                  {activeTab === 'features' && (
                    <ul className="space-y-1.5">
                      {product.features.map((f, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#00d4ff] mt-0.5 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === 'specs' && (
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                          <span className="text-[10px] text-slate-400 block font-semibold">{key}</span>
                          <span className="text-xs font-bold text-slate-800">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'delivery' && (
                    <div className="space-y-2 text-slate-700">
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-[#0a192f] flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-slate-900">Showroom Pickup:</strong>
                          Ready for 1-hour free pickup at Downtown Dubai & Deira City Centre showrooms.
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-slate-900">Doorstep Delivery:</strong>
                          Same-day courier in Dubai for orders before 4:00 PM. Next-day delivery to Abu Dhabi, Sharjah & all Emirates.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
