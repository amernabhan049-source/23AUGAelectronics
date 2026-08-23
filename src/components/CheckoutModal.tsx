import React, { useState } from 'react';
import { 
  X, 
  CheckCircle, 
  Truck, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discountAmount?: number;
  promoCode?: string;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  discountAmount = 0,
  promoCode,
  onOrderSuccess,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'details' | 'success'>('details');
  const [formData, setFormData] = useState({
    fullName: 'Salem Al Mansoori',
    email: 'salem.tech@example.ae',
    phone: '+971 50 123 4567',
    emirate: 'Dubai',
    area: 'Downtown Dubai (Near Dubai Mall)',
    streetAddress: 'Boulevard Point, Apt 1402',
    deliveryType: 'express', // 'express' | 'standard' | 'pickup'
    paymentMethod: 'applepay', // 'cod' | 'card' | 'applepay' | 'tabby'
    notes: 'Please call before arrival at Dubai security gate.',
  });

  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = formData.deliveryType === 'pickup' ? 0 : formData.deliveryType === 'express' ? 20 : (subtotal >= 200 ? 0 : 25);
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = 'DXB-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomId);
    setStep('success');
    onOrderSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        id="checkout-modal"
        className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0a192f] text-white">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#00d4ff]" />
            </div>
            <div>
              <h2 className="text-base font-bold font-['Outfit',sans-serif] text-white">
                {step === 'details' ? 'Dubai Express Checkout' : 'Order Placed Successfully!'}
              </h2>
              <p className="text-xs text-slate-300">
                {step === 'details' ? 'A Electronics • Official UAE Warranty' : 'Your order is being prepared for dispatch'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="overflow-y-auto p-6 flex-1">
          {step === 'details' ? (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              {/* Order Quick Summary Pill */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 font-medium">Order Total ({items.length} items):</span>
                  <div className="text-xl font-black text-[#0a192f] font-['Outfit',sans-serif]">
                    AED {total.toLocaleString()}
                  </div>
                </div>
                {promoCode && (
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-lg border border-emerald-200">
                    Applied: {promoCode}
                  </span>
                )}
              </div>

              {/* 1. Customer & Delivery Address */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-[#0a192f] text-[#00d4ff] text-xs flex items-center justify-center font-bold">1</span>
                  <span>UAE Delivery Address</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-[#00d4ff]"
                      />
                      <User className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">UAE Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-[#00d4ff]"
                      />
                      <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Emirate</label>
                    <select
                      value={formData.emirate}
                      onChange={(e) => setFormData({ ...formData, emirate: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-[#00d4ff]"
                    >
                      <option value="Dubai">Dubai (Same-Day Available)</option>
                      <option value="Abu Dhabi">Abu Dhabi</option>
                      <option value="Sharjah">Sharjah</option>
                      <option value="Ajman">Ajman</option>
                      <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                      <option value="Fujairah">Fujairah</option>
                      <option value="Umm Al Quwain">Umm Al Quwain</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Area / Neighborhood</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Downtown Dubai, Dubai Marina, Jumeirah..."
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-[#00d4ff]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Building, Street & Apartment</label>
                    <input
                      type="text"
                      required
                      placeholder="Building name, Street, Apartment or Villa number"
                      value={formData.streetAddress}
                      onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-[#00d4ff]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Delivery Speed */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-[#0a192f] text-[#00d4ff] text-xs flex items-center justify-center font-bold">2</span>
                  <span>Delivery Speed</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className={`p-3 rounded-2xl border cursor-pointer flex flex-col justify-between transition-all ${
                    formData.deliveryType === 'express' ? 'border-[#00d4ff] bg-slate-50 ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <Truck className="w-4 h-4 text-[#00d4ff]" />
                      <input
                        type="radio"
                        name="deliveryType"
                        checked={formData.deliveryType === 'express'}
                        onChange={() => setFormData({ ...formData, deliveryType: 'express' })}
                        className="text-[#0a192f]"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">3-Hour Express</div>
                      <div className="text-[10px] text-slate-500">Across Dubai • AED 20</div>
                    </div>
                  </label>

                  <label className={`p-3 rounded-2xl border cursor-pointer flex flex-col justify-between transition-all ${
                    formData.deliveryType === 'standard' ? 'border-[#00d4ff] bg-slate-50 ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <Truck className="w-4 h-4 text-slate-600" />
                      <input
                        type="radio"
                        name="deliveryType"
                        checked={formData.deliveryType === 'standard'}
                        onChange={() => setFormData({ ...formData, deliveryType: 'standard' })}
                        className="text-[#0a192f]"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Standard Delivery</div>
                      <div className="text-[10px] text-slate-500">24-48h UAE • {subtotal >= 200 ? 'FREE' : 'AED 25'}</div>
                    </div>
                  </label>

                  <label className={`p-3 rounded-2xl border cursor-pointer flex flex-col justify-between transition-all ${
                    formData.deliveryType === 'pickup' ? 'border-[#00d4ff] bg-slate-50 ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      <input
                        type="radio"
                        name="deliveryType"
                        checked={formData.deliveryType === 'pickup'}
                        onChange={() => setFormData({ ...formData, deliveryType: 'pickup' })}
                        className="text-[#0a192f]"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Store Pickup</div>
                      <div className="text-[10px] text-slate-500">Downtown / Deira • FREE</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-[#0a192f] uppercase tracking-wider flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-[#0a192f] text-[#00d4ff] text-xs flex items-center justify-center font-bold">3</span>
                  <span>Payment Method in Dubai</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <label className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    formData.paymentMethod === 'applepay' ? 'border-[#00d4ff] bg-slate-50 font-bold ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white'
                  }`}>
                    <Smartphone className="w-5 h-5 mx-auto text-slate-900 mb-1" />
                    <span className="text-xs text-slate-800 block">Apple Pay</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="sr-only"
                      checked={formData.paymentMethod === 'applepay'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'applepay' })}
                    />
                  </label>

                  <label className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    formData.paymentMethod === 'card' ? 'border-[#00d4ff] bg-slate-50 font-bold ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white'
                  }`}>
                    <CreditCard className="w-5 h-5 mx-auto text-[#0a192f] mb-1" />
                    <span className="text-xs text-slate-800 block">Card on Delivery</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="sr-only"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    />
                  </label>

                  <label className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    formData.paymentMethod === 'cod' ? 'border-[#00d4ff] bg-slate-50 font-bold ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white'
                  }`}>
                    <Banknote className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
                    <span className="text-xs text-slate-800 block">Cash on Delivery</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="sr-only"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    />
                  </label>

                  <label className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${
                    formData.paymentMethod === 'tabby' ? 'border-[#00d4ff] bg-slate-50 font-bold ring-2 ring-[#00d4ff]/20' : 'border-slate-200 bg-white'
                  }`}>
                    <Sparkles className="w-5 h-5 mx-auto text-purple-600 mb-1" />
                    <span className="text-xs text-slate-800 block">Tabby 4-Split</span>
                    <input
                      type="radio"
                      name="paymentMethod"
                      className="sr-only"
                      checked={formData.paymentMethod === 'tabby'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'tabby' })}
                    />
                  </label>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <button
                  id="submit-order-btn"
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Confirm Order • Pay AED {total.toLocaleString()}</span>
                  <ArrowRight className="w-4 h-4 text-[#00d4ff]" />
                </button>

                <div className="flex items-center justify-center space-x-2 text-slate-500 text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#00d4ff]" />
                  <span>Official UAE TDRA Guarantee • Free Returns in Dubai Showrooms</span>
                </div>
              </div>

            </form>
          ) : (
            /* Order Success State */
            <div className="py-8 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">CONFIRMATION</span>
                <h3 className="text-2xl font-black text-[#0a192f] font-['Outfit',sans-serif]">
                  Order Placed Successfully!
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-800">{formData.fullName}</strong>. Your tech package is being packaged at our Dubai central logistics hub.
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left max-w-md mx-auto space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Order Reference:</span>
                  <span className="font-mono font-bold text-[#0a192f]">{orderNumber}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Delivery Address:</span>
                  <span className="font-semibold text-slate-800 text-right">{formData.streetAddress}, {formData.area}, {formData.emirate}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Delivery Service:</span>
                  <span className="font-semibold text-slate-800">{formData.deliveryType === 'express' ? '3-Hour Dubai Express' : 'Standard Courier'}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-bold">
                  <span>Total Amount:</span>
                  <span className="text-[#0a192f]">AED {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 bg-[#0a192f] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
