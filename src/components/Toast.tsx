import React from 'react';
import { ShoppingCart, Heart, Check, X } from 'lucide-react';
import { Product } from '../types';

export interface ToastMessage {
  id: string;
  type: 'cart' | 'wishlist' | 'info';
  title: string;
  subtitle?: string;
  product?: Product;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
  onOpenCart?: () => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss, onOpenCart }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#0a192f] text-white p-4 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center space-x-3.5 animate-in slide-in-from-bottom-5 duration-200"
        >
          <div className={`p-2 rounded-xl flex-shrink-0 ${
            toast.type === 'cart' 
              ? 'bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30' 
              : toast.type === 'wishlist' 
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          }`}>
            {toast.type === 'cart' ? (
              <ShoppingCart className="w-4 h-4" />
            ) : toast.type === 'wishlist' ? (
              <Heart className="w-4 h-4 fill-rose-400" />
            ) : (
              <Check className="w-4 h-4" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-white truncate">{toast.title}</h5>
            {toast.subtitle && (
              <p className="text-[11px] text-slate-300 truncate mt-0.5">{toast.subtitle}</p>
            )}
          </div>

          {toast.type === 'cart' && onOpenCart && (
            <button
              onClick={() => {
                onOpenCart();
                onDismiss(toast.id);
              }}
              className="text-xs text-[#00d4ff] hover:text-[#00d4ff]/80 font-bold px-2.5 py-1 bg-slate-900 rounded-lg border border-slate-700 flex-shrink-0 cursor-pointer"
            >
              View Cart
            </button>
          )}

          <button
            onClick={() => onDismiss(toast.id)}
            className="text-slate-400 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
