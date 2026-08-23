import React from 'react';
import { 
  Flame, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Tag, 
  Percent,
  CheckCircle2,
  Zap
} from 'lucide-react';

interface DealsOfTheWeekBannerProps {
  onDealsClick: () => void;
}

export const DealsOfTheWeekBanner: React.FC<DealsOfTheWeekBannerProps> = ({
  onDealsClick,
}) => {
  const featuredDealChips = [
    { label: 'iPhone 16 Pro Max', discount: 'AED 500 OFF', color: 'from-amber-500/20 to-amber-500/5' },
    { label: 'Sony WH-1000XM5', discount: '23% OFF', color: 'from-cyan-500/20 to-cyan-500/5' },
    { label: 'MacBook Pro 16" M3', discount: 'VIP Delivery', color: 'from-purple-500/20 to-purple-500/5' },
    { label: 'Apple Watch Ultra 2', discount: 'Save AED 400', color: 'from-emerald-500/20 to-emerald-500/5' },
  ];

  return (
    <section id="deals-of-the-week" className="py-12 sm:py-16 bg-slate-100/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Colourful Banner Container */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a192f] via-[#0f2744] to-[#132d52] border border-[#00d4ff]/30 shadow-2xl p-6 sm:p-10 lg:p-12 text-white">
          
          {/* Ambient Lighting & Colourful Glow Accents */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 bg-[#00d4ff]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-72 h-72 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#00d4ff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          {/* Banner Content Layout */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Narrative & CTA */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
                <span>LIMITED TIME OFFERS • UP TO 45% OFF</span>
              </div>

              {/* Title & Description */}
              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-['Outfit',sans-serif] tracking-tight leading-tight">
                  <span className="text-white">Deals of the </span>
                  <span className="bg-gradient-to-r from-[#00d4ff] via-amber-300 to-rose-400 bg-clip-text text-transparent">
                    week
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Huge discounts refreshed every Monday. Hand-picked smartphones, gaming rigs, noise-canceling headphones, and tablets at Dubai’s lowest guaranteed prices.
                </p>
              </div>

              {/* Quick Perks Checklist */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d4ff]" />
                  <span>Free Express Courier</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Extra 5% with Tabby/Tamara</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Official UAE Warranty</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  id="deals-of-week-cta-btn"
                  onClick={onDealsClick}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-[#0a192f] font-black text-base shadow-xl shadow-amber-400/25 ring-2 ring-amber-400/30 flex items-center justify-center space-x-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Tag className="w-5 h-5 text-[#0a192f]" />
                  <span>Shop Deals of the Week</span>
                  <ArrowRight className="w-4 h-4 text-[#0a192f] stroke-[2.5]" />
                </button>

                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Clock className="w-4 h-4 text-[#00d4ff]" />
                  <span>Refreshes in 4 days</span>
                </div>
              </div>

            </div>

            {/* Right Interactive Offer Chips Grid */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {featuredDealChips.map((deal, idx) => (
                  <div
                    key={idx}
                    onClick={onDealsClick}
                    className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 hover:border-[#00d4ff]/60 transition-all cursor-pointer group shadow-lg flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/60 text-[#00d4ff] border border-slate-700">
                        Hot Drop
                      </span>
                      <Percent className="w-4 h-4 text-amber-400" />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#00d4ff] transition-colors line-clamp-1">
                        {deal.label}
                      </h4>
                      <div className="text-xs font-black text-amber-300 mt-1 flex items-center space-x-1">
                        <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span>{deal.discount}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300 group-hover:text-white">
                      <span>View offer</span>
                      <ArrowRight className="w-3 h-3 text-[#00d4ff] transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
