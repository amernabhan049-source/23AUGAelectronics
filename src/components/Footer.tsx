import React, { useState } from 'react';
import { 
  Zap, 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  ArrowRight, 
  Check, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin,
  Youtube,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Banknote,
  ExternalLink
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCategory: (category: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const quickLinks = [
    { label: 'Home', section: 'home' },
    { label: 'Shop', section: 'shop' },
    { label: 'About', section: 'about' },
    { label: 'Contact', section: 'contact' },
  ];

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-400 hover:border-pink-500/40' },
    { name: 'Twitter / X', icon: Twitter, href: 'https://twitter.com', color: 'hover:text-[#00d4ff] hover:border-[#00d4ff]/40' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com', color: 'hover:text-blue-400 hover:border-blue-500/40' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-sky-400 hover:border-sky-500/40' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-400 hover:border-red-500/40' },
  ];

  return (
    <footer className="bg-[#0a192f] text-slate-300 border-t border-slate-800 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Newsletter Subscription Strip */}
      <div className="border-b border-slate-800/80 py-8 sm:py-10 bg-[#071324]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center lg:text-left">
              <span className="text-xs font-bold uppercase text-[#00d4ff] tracking-wider">
                JOIN A ELECTRONICS CLUB
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                Get AED 50 Off Your First Dubai Order
              </h3>
              <p className="text-xs text-slate-400 max-w-lg">
                Subscribe for private flash deal alerts, new flagship tech arrivals & exclusive vouchers.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex-1 max-w-md">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email (e.g. name@dubai.ae)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0a192f] border border-slate-700 text-white placeholder-slate-400 text-xs px-4 py-3 rounded-xl focus:outline-none focus:border-[#00d4ff] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#00d4ff] hover:bg-[#38bdf8] active:bg-[#0284c7] text-[#0a192f] text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-all shadow-md shadow-[#00d4ff]/20 hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Subscribed!</span>
                    </>
                  ) : (
                    <>
                      <span>Join Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#00d4ff] font-semibold mt-2 text-center sm:text-left">
                  Welcome to A Electronics! Use promo code <strong className="text-white">A50</strong> for AED 50 discount.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Brand & Bio (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#00d4ff]/15 border border-[#00d4ff]/40 flex items-center justify-center text-[#00d4ff] shadow-lg shadow-[#00d4ff]/10">
                <Zap className="w-6 h-6 fill-[#00d4ff]" />
              </div>
              <div>
                <span className="text-2xl font-black text-white tracking-tight font-['Outfit',sans-serif]">
                  A <span className="text-[#00d4ff] italic">ELECTRONICS</span>
                </span>
                <span className="block text-[10px] tracking-widest uppercase text-[#00d4ff] font-semibold -mt-1">
                  Dubai • UAE
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Dubai's premier destination for original smartphones, laptops, gaming gear, high-end audio, and smart living tech with official UAE warranty and 3-hour same-day delivery.
            </p>

            {/* Social Icons Strip */}
            <div className="pt-2">
              <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                Connect with us
              </span>
              <div className="flex items-center space-x-2.5">
                {socialLinks.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-9 h-9 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center text-slate-400 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${item.color}`}
                      aria-label={item.name}
                      title={item.name}
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.section}>
                  <button
                    id={`footer-nav-${link.section}`}
                    onClick={() => onNavigate(link.section)}
                    className="hover:text-[#00d4ff] flex items-center space-x-1.5 transition-colors group cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-[#00d4ff] transition-colors" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('deals')}
                  className="hover:text-[#00d4ff] flex items-center space-x-1.5 transition-colors group cursor-pointer text-amber-300 font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-[#00d4ff] transition-colors" />
                  <span className="group-hover:translate-x-1 transition-transform">Flash Deals</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Categories (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Top Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => { onNavigate('shop'); onSelectCategory('phones'); }} 
                  className="hover:text-[#00d4ff] transition-colors cursor-pointer"
                >
                  Smartphones & iPhones
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('shop'); onSelectCategory('laptops'); }} 
                  className="hover:text-[#00d4ff] transition-colors cursor-pointer"
                >
                  MacBooks & Pro Laptops
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('shop'); onSelectCategory('audio'); }} 
                  className="hover:text-[#00d4ff] transition-colors cursor-pointer"
                >
                  Studio Audio & Headphones
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('shop'); onSelectCategory('wearables'); }} 
                  className="hover:text-[#00d4ff] transition-colors cursor-pointer"
                >
                  Smartwatches & Wearables
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('shop'); onSelectCategory('gaming'); }} 
                  className="hover:text-[#00d4ff] transition-colors cursor-pointer"
                >
                  Gaming Consoles & VR
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details & Support (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Contact & Support
            </h4>
            
            <div className="space-y-3 text-xs text-slate-400">
              {/* Dubai Address */}
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                <div className="leading-snug">
                  <span className="font-semibold text-slate-200 block">Dubai Address:</span>
                  <span>A Electronics Showroom, Sheikh Zayed Road, Al Quoz 3, Dubai, UAE</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#00d4ff] flex-shrink-0" />
                <div>
                  <span className="font-semibold text-slate-200 block">Phone:</span>
                  <a href="tel:+97143988800" className="hover:text-[#00d4ff] transition-colors font-medium">
                    +971 4 398 8800
                  </a>
                </div>
              </div>

              {/* Support 9am - 9pm */}
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200 block">Support Hours:</span>
                  <span className="text-emerald-400 font-bold">9:00 AM – 9:00 PM (Daily GST)</span>
                  <span className="block text-[11px] text-slate-500">English & Arabic Assistance</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Payment Icons & Security Strip */}
        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Accepted Payment Methods
            </span>
            <span className="text-[11px] text-slate-500">
              Safe, encrypted checkout with instant UAE order confirmation
            </span>
          </div>

          {/* Payment Badges: Visa, Mastercard, Apple Pay, Cash on Delivery */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {/* Visa */}
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 flex items-center space-x-1.5 shadow-sm hover:border-slate-700 transition-colors">
              <span className="font-black text-sm text-[#1434CB] bg-white px-1.5 py-0.5 rounded tracking-tighter italic">
                VISA
              </span>
              <span className="text-xs font-bold text-slate-300">Visa</span>
            </div>

            {/* Mastercard */}
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 flex items-center space-x-1.5 shadow-sm hover:border-slate-700 transition-colors">
              <div className="flex items-center -space-x-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block opacity-90" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] inline-block opacity-90" />
              </div>
              <span className="text-xs font-bold text-slate-300">Mastercard</span>
            </div>

            {/* Apple Pay */}
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white flex items-center space-x-1.5 shadow-sm hover:border-slate-700 transition-colors">
              <Smartphone className="w-3.5 h-3.5 text-slate-200" />
              <span className="text-xs font-bold text-slate-200">Apple Pay</span>
            </div>

            {/* Cash on Delivery */}
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-emerald-300 flex items-center space-x-1.5 shadow-sm hover:border-emerald-500/30 transition-colors">
              <Banknote className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-bold text-slate-200">Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Mandatory Signature Line */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500">
          <div>
            © 2026 A Electronics LLC (Dubai, UAE). All rights reserved.
          </div>

          {/* Requested Signature Line */}
          <div className="text-xs font-medium text-slate-400 flex items-center justify-center space-x-1.5 flex-wrap">
            <span className="text-slate-300 font-semibold">A Electronics</span>
            <span>·</span>
            <span>built at London International</span>
            <span>·</span>
            <a 
              href="https://lisrc.ae" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#00d4ff] hover:underline font-bold hover:text-white transition-colors"
            >
              lisrc.ae
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
