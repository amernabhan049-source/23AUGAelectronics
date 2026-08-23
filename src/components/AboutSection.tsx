import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Truck, 
  Award, 
  MapPin, 
  Users, 
  Building2, 
  Clock, 
  CheckCircle2
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0a192f] text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-[#00d4ff] fill-[#00d4ff]" />
            <span>ABOUT A ELECTRONICS DUBAI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit',sans-serif]">
            Dubai's Trusted Destination for Flagship Technology
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Headquartered in Downtown Dubai, <strong className="text-slate-900">A Electronics</strong> bridges world-class innovation with unmatched local retail service, offering 100% genuine electronics with official UAE warranties and express same-day courier dispatch.
          </p>
        </div>

        {/* 4 Stats Bento */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          <div className="bg-[#0a192f] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg border border-slate-800 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-2xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] mb-4">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-white font-['Outfit',sans-serif]">50,000+</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Happy UAE Customers</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Across Dubai & all Emirates</div>
          </div>

          <div className="bg-[#0a192f] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg border border-slate-800 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-2xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-white font-['Outfit',sans-serif]">4 Stores</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Dubai Retail Hubs</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Downtown, Deira, MOE & Marina</div>
          </div>

          <div className="bg-[#0a192f] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg border border-slate-800 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-2xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-white font-['Outfit',sans-serif]">100%</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Genuine UAE Warranty</div>
            <div className="text-[11px] text-slate-400 mt-0.5">TDRA / Official Distributors</div>
          </div>

          <div className="bg-[#0a192f] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg border border-slate-800 hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-3xl font-black text-white font-['Outfit',sans-serif]">3 Hours</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Average Dubai Delivery</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Orders placed before 4:00 PM</div>
          </div>
        </div>

        {/* Narrative Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[#0a192f] font-['Outfit',sans-serif]">
              Why Tech Enthusiasts in Dubai Choose “A Electronics”
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We started with a single boutique showroom in Dubai and grew into one of the UAE's favorite electronic retailers. Whether you are upgrading to the latest Apple iPhone, building an RTX gaming workstation, or outfitting your smart home with 4K OLED screens, we provide tested gear at competitive AED prices.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700">
                  <strong>Zero Gray Market Stock:</strong> Every device has authentic UAE power plugs and local warranty validation.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700">
                  <strong>Hands-On Dubai Showrooms:</strong> Test out noise-canceling headphones, cameras, and laptops before you buy.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700">
                  <strong>Flexible Local Payments:</strong> Pay securely with Apple Pay, Visa/Mastercard, or Cash on Delivery at your doorstep.
                </span>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
            <img
              src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1000&q=80"
              alt="A Electronics Dubai Experience Center"
              className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/90 via-[#0a192f]/30 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <div className="text-xs font-bold text-[#00d4ff] uppercase">A Electronics Flagship Experience</div>
                <div className="text-base font-bold">Downtown Dubai & Sheikh Zayed Road Showrooms</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
