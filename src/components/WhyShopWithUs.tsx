import React from 'react';
import { 
  BadgeCheck, 
  Shield, 
  Truck, 
  RotateCcw, 
  Banknote, 
  Sparkles 
} from 'lucide-react';

export const WhyShopWithUs: React.FC = () => {
  const benefits = [
    {
      id: 'benefit-genuine',
      title: 'Genuine Products',
      subtitle: '100% authentic TDRA certified devices',
      icon: BadgeCheck,
      badge: 'Official Stock',
    },
    {
      id: 'benefit-warranty',
      title: '1-Year Warranty',
      subtitle: 'Official brand & Gulf-wide coverage',
      icon: Shield,
      badge: 'Protected',
    },
    {
      id: 'benefit-delivery',
      title: 'Free UAE Delivery',
      subtitle: 'Fast 3h express in Dubai & Emirates',
      icon: Truck,
      badge: 'Same-Day',
    },
    {
      id: 'benefit-returns',
      title: 'Easy 7-Day Returns',
      subtitle: 'Instant swap or store return policy',
      icon: RotateCcw,
      badge: 'Hassle-Free',
    },
    {
      id: 'benefit-cod',
      title: 'Cash on Delivery',
      subtitle: 'Pay at doorstep with cash or card',
      icon: Banknote,
      badge: 'Zero Risk',
    },
  ];

  return (
    <section id="why-shop-with-us" className="py-10 sm:py-14 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0a192f]/5 border border-[#0a192f]/10 text-[#0a192f] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#00d4ff]" />
            <span>The A Electronics Promise</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0a192f] font-['Outfit',sans-serif] tracking-tight">
            Why shop with us
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enjoy premium peace of mind with guaranteed authenticity and premier service across the UAE.
          </p>
        </div>

        {/* 5-Item Strip Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {benefits.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="group relative bg-slate-50 hover:bg-[#0a192f] border border-slate-200 hover:border-[#00d4ff] p-5 rounded-2xl sm:rounded-3xl transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-[#0a192f]/10 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#00d4ff] text-[#0a192f] shadow-sm border border-slate-100 group-hover:border-transparent flex items-center justify-center transition-colors duration-200">
                      <IconComponent className="w-6 h-6 text-[#0a192f] group-hover:text-[#0a192f] transition-colors" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#00d4ff] bg-white group-hover:bg-slate-900 px-2 py-0.5 rounded-full border border-slate-200 group-hover:border-slate-800 transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0a192f] group-hover:text-white transition-colors font-['Outfit',sans-serif]">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs text-slate-600 group-hover:text-slate-300 mt-1 transition-colors leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 group-hover:border-slate-800 flex items-center space-x-1.5 text-[11px] font-semibold text-emerald-600 group-hover:text-[#00d4ff] transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-[#00d4ff] inline-block" />
                  <span>Guaranteed</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
