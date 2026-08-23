import React from 'react';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Watch,
  Gamepad2, 
  Camera, 
  Tv, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Category } from '../types';

interface CategoryGridProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-6 h-6" />;
      case 'Laptop':
        return <Laptop className="w-6 h-6" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6" />;
      case 'Watch':
        return <Watch className="w-6 h-6" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-6 h-6" />;
      case 'Camera':
        return <Camera className="w-6 h-6" />;
      case 'Tv':
        return <Tv className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="categories" className="py-14 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00d4ff] inline-block" />
              <span>EXPLORE DEPARTMENTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] font-['Outfit',sans-serif]">
              Featured Tech Categories
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Browse top electronics brands, genuine Gulf warranty items, and Dubai express stock.
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('all')}
            className="inline-flex items-center text-sm font-bold text-[#0a192f] hover:text-[#00d4ff] space-x-1 transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>View Complete Catalog</span>
            <ArrowRight className="w-4 h-4 text-[#00d4ff]" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                id={`category-card-${cat.slug}`}
                onClick={() => onSelectCategory(cat.slug)}
                className={`group relative text-left rounded-2xl p-4 transition-all duration-200 border cursor-pointer flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? 'bg-slate-50 border-[#00d4ff] ring-2 ring-[#00d4ff]/20 shadow-md'
                    : 'bg-slate-50/70 hover:bg-white border-slate-200/80 hover:border-[#00d4ff] hover:shadow-lg hover:shadow-cyan-500/5'
                }`}
              >
                {/* Top Icon & Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl transition-colors ${
                    isSelected 
                      ? 'bg-[#0a192f] text-[#00d4ff]' 
                      : 'bg-white text-[#0a192f] shadow-sm border border-slate-200/80 group-hover:bg-[#0a192f] group-hover:text-[#00d4ff]'
                  }`}>
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {cat.itemCount}+ items
                  </span>
                </div>

                {/* Name & Subtitle */}
                <div>
                  <h3 className={`text-sm font-bold leading-snug group-hover:text-blue-600 transition-colors ${
                    isSelected ? 'text-[#0a192f] font-extrabold' : 'text-slate-900'
                  }`}>
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                    {cat.description}
                  </p>
                </div>

                {/* Subtle bottom indicator */}
                <div className="mt-3 flex items-center text-xs font-semibold text-[#0a192f] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 ml-1 text-[#00d4ff] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
