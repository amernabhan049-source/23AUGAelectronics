import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  Sparkles,
  Tag
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (appliedPromo?: string, discountAmount?: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 200;
  const isFreeDelivery = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0;
  const deliveryFee = isFreeDelivery ? 0 : 25;

  let discountAmount = 0;
  if (appliedPromo === 'DUBAI10') {
    discountAmount = Math.round(subtotal * 0.1);
  } else if (appliedPromo === 'WELCOME50') {
    discountAmount = Math.min(50, subtotal);
  }

  const vatAmount = Math.round(subtotal * 0.05); // 5% UAE VAT
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);
  const progressToFree = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'DUBAI10') {
      setAppliedPromo('DUBAI10');
      setPromoCode('');
    } else if (code === 'WELCOME50') {
      setAppliedPromo('WELCOME50');
      setPromoCode('');
    } else {
      setPromoError('Invalid code. Try "DUBAI10" for 10% off');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          id="cart-slideover"
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 bg-[#0a192f] text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center shadow-md">
                <ShoppingCart className="w-5 h-5 text-[#00d4ff]" />
              </div>
              <div>
                <h2 className="text-base font-bold font-['Outfit',sans-serif] text-white">Shopping Cart</h2>
                <p className="text-xs text-slate-300">{items.length} {items.length === 1 ? 'item' : 'items'} selected</p>
              </div>
            </div>

            <button
              id="close-cart-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0a192f] mb-1.5">
              <span className="flex items-center space-x-1">
                <Truck className="w-3.5 h-3.5 text-[#00d4ff] mr-1" />
                {isFreeDelivery ? 'You unlocked Free Dubai Delivery!' : `Add AED ${(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString()} for Free Delivery`}
              </span>
              <span className="font-bold text-[#0a192f]">{Math.round(progressToFree)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0a192f] transition-all duration-300 rounded-full"
                style={{ width: `${progressToFree}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800">Your Dubai cart is empty</h3>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Explore our electronics catalog with genuine UAE warranty and same-day delivery.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#0a192f] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 flex space-x-4">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 bg-slate-50 rounded-xl p-2 flex-shrink-0 flex items-center justify-center border border-slate-100">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {item.selectedColor && (
                      <p className="text-[11px] text-slate-500">Color: {item.selectedColor}</p>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm font-extrabold text-[#0a192f] font-['Outfit',sans-serif]">
                        AED {(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-800 min-w-[1.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Summary Area */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-4">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder='Use code "DUBAI10"'
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold uppercase placeholder-normal text-slate-800 focus:outline-none focus:border-[#00d4ff]"
                    />
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0a192f] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[11px] text-rose-600 font-semibold">{promoError}</p>}
                {appliedPromo && (
                  <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                    <span>Coupon "{appliedPromo}" active (-10%)</span>
                    <button onClick={() => setAppliedPromo(null)} className="text-emerald-900 font-bold hover:underline cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}
              </form>

              {/* Cost Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">AED {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Promo Discount</span>
                    <span>- AED {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Dubai Delivery</span>
                  <span className="font-semibold text-slate-900">
                    {deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `AED ${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Estimated 5% UAE VAT</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-base font-black text-[#0a192f] pt-2 border-t border-slate-200 font-['Outfit',sans-serif]">
                  <span>Total (AED)</span>
                  <span className="text-lg">AED {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="cart-proceed-checkout-btn"
                onClick={() => onProceedToCheckout(appliedPromo || undefined, discountAmount)}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition-all active:scale-98 cursor-pointer"
              >
                <span>Proceed to Dubai Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#00d4ff]" />
              </button>

              <div className="flex items-center justify-center space-x-3 text-[11px] text-slate-400">
                <span className="flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#00d4ff]" />
                  Official UAE Warranty
                </span>
                <span>•</span>
                <span>Cash on Delivery / Apple Pay</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
