import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  Grid, 
  List, 
  ShoppingCart, 
  Heart, 
  Star, 
  Check, 
  ShieldCheck, 
  Truck, 
  X,
  ChevronDown,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { Product, Category, FilterState } from '../types';
import { BRANDS } from '../data/mockData';

interface ProductCatalogProps {
  products: Product[];
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
  searchQuery,
  onSearchChange,
}) => {
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount'>('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [addedIds, setAddedIds] = useState<string[]>([]);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Brand filter
      if (selectedBrand !== 'All Brands' && p.brand !== selectedBrand) {
        return false;
      }
      // Price filter
      if (p.price > maxPrice) {
        return false;
      }
      // In stock
      if (onlyInStock && !p.inStock) {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        const matchesCategory = p.category.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesDesc) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return (b.discountPercent || 0) - (a.discountPercent || 0);
      return 0; // featured
    });
  }, [products, selectedCategory, selectedBrand, maxPrice, onlyInStock, searchQuery, sortBy]);

  const handleAddWithFeedback = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSelectedBrand('All Brands');
    setMaxPrice(15000);
    setSortBy('featured');
    setOnlyInStock(false);
    onSearchChange('');
  };

  const hasActiveFilters = 
    selectedCategory !== 'all' || 
    selectedBrand !== 'All Brands' || 
    maxPrice < 15000 || 
    onlyInStock || 
    searchQuery.trim() !== '';

  return (
    <section id="shop" className="py-14 bg-[#f8fafc] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title & Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 gap-4 border-b border-slate-200/80">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-[#0a192f] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#00d4ff] inline-block" />
              <span className="font-bold tracking-wider uppercase">DUBAI CATALOG</span>
              <span>•</span>
              <span className="text-slate-500">Showing {filteredProducts.length} Tech Products</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a192f] font-['Outfit',sans-serif]">
              Shop Electronics & Gadgets
            </h2>
          </div>

          {/* Controls: Search, View Toggle, Filter Mobile Trigger */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white border border-slate-200 rounded-xl px-4 py-2.5 pr-8 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#00d4ff] shadow-sm cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
                <option value="discount">Biggest UAE Discounts</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* View Mode Toggle (Grid/List) */}
            <div className="hidden sm:flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
              <button
                id="viewmode-grid-btn"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#0a192f] text-[#00d4ff] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                id="viewmode-list-btn"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#0a192f] text-[#00d4ff] shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Filter Drawer Button */}
            <button
              id="mobile-filters-trigger-btn"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center space-x-1.5 bg-white border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-700 shadow-sm cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#00d4ff]" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-[#00d4ff] ml-1" />
              )}
            </button>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-xs font-semibold text-slate-500">Active Filters:</span>
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center bg-slate-200/70 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-300">
                Category: {categories.find((c) => c.slug === selectedCategory)?.name}
                <button onClick={() => onSelectCategory('all')} className="ml-1.5 hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {selectedBrand !== 'All Brands' && (
              <span className="inline-flex items-center bg-slate-200/70 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-300">
                Brand: {selectedBrand}
                <button onClick={() => setSelectedBrand('All Brands')} className="ml-1.5 hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {maxPrice < 15000 && (
              <span className="inline-flex items-center bg-slate-200/70 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-300">
                Max: AED {maxPrice.toLocaleString()}
                <button onClick={() => setMaxPrice(15000)} className="ml-1.5 hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {onlyInStock && (
              <span className="inline-flex items-center bg-emerald-50 text-emerald-800 text-xs font-medium px-2.5 py-1 rounded-lg border border-emerald-200">
                In Stock Only
                <button onClick={() => setOnlyInStock(false)} className="ml-1.5 hover:text-emerald-950">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center bg-slate-200/70 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-lg border border-slate-300">
                Query: "{searchQuery}"
                <button onClick={() => onSearchChange('')} className="ml-1.5 hover:text-rose-600">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 underline ml-2 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Main Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          
          {/* Desktop Filter Sidebar */}
          <aside className={`lg:col-span-3 space-y-6 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-6">
              
              {/* Category Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-3 flex items-center justify-between">
                  <span>Categories</span>
                  <span className="text-[10px] text-blue-600 font-semibold">{categories.length}</span>
                </h3>
                <div className="space-y-1">
                  <button
                    onClick={() => onSelectCategory('all')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-[#0a192f] text-[#00d4ff] font-bold shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>All Products</span>
                    <span>{products.length}</span>
                  </button>
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => onSelectCategory(cat.slug)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0a192f] text-[#00d4ff] font-bold shadow-sm'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span className="text-[11px] opacity-75">{cat.itemCount}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a192f] mb-3">
                  Brand
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {BRANDS.map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        selectedBrand === b
                          ? 'bg-[#0a192f] text-[#00d4ff] font-bold shadow-sm'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a192f]">
                    Max Price (AED)
                  </h3>
                  <span className="text-xs font-bold text-[#0a192f] font-['Outfit',sans-serif]">
                    AED {maxPrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={15000}
                  step={250}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0a192f]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>AED 500</span>
                  <span>AED 15,000</span>
                </div>
              </div>

              {/* Availability Filter */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center space-x-2.5 cursor-pointer text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#0a192f] focus:ring-[#00d4ff]"
                  />
                  <span>In Stock in Dubai only</span>
                </label>
              </div>

              {/* Dubai Guarantee Badge in Sidebar */}
              <div className="pt-4 border-t border-slate-100 bg-slate-50 -mx-5 -mb-5 p-5 rounded-b-2xl">
                <div className="flex items-center space-x-2 text-[#0a192f] text-xs font-bold mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Dubai Buyer Protection</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  All devices come with TDRA telecom certificate and official warranty.
                </p>
              </div>

            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-4">
                <div className="w-16 h-16 bg-slate-100 text-[#0a192f] rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">No Electronics Found</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    We couldn't find any products matching your current filters. Try changing your search query or reset filters.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#0a192f] text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-md cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* GRID VIEW */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isAdded = addedIds.includes(product.id);
                  const wish = isWishlisted(product.id);

                  return (
                    <div
                      key={product.id}
                      id={`product-card-${product.id}`}
                      onClick={() => onSelectProduct(product)}
                      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#00d4ff] hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
                    >
                      {/* Card Top: Badges & Wishlist */}
                      <div className="relative p-4 pb-0 flex items-center justify-between">
                        {product.badge ? (
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#0a192f] border border-slate-200 text-[11px] font-bold">
                            {product.badge}
                          </span>
                        ) : product.discountPercent ? (
                          <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold">
                            {product.discountPercent}% OFF
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 text-[10px] text-slate-400 font-semibold uppercase">
                            {product.brand}
                          </span>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(product);
                          }}
                          className={`p-2 rounded-xl transition-colors cursor-pointer ${
                            wish
                              ? 'bg-rose-50 text-rose-600'
                              : 'text-slate-400 hover:text-rose-500 hover:bg-slate-50'
                          }`}
                          title="Save to Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${wish ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>

                      {/* Product Image */}
                      <div className="h-48 w-full p-4 flex items-center justify-center relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="p-4 pt-0 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-500">{product.brand}</span>
                            <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                              <Star className="w-3.5 h-3.5 fill-amber-400" />
                              <span>{product.rating}</span>
                              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
                            </div>
                          </div>
                          <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                            {product.name}
                          </h3>
                          <div className="flex items-center space-x-1.5 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                            <Truck className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                            <span className="truncate">{product.dubaiDelivery}</span>
                          </div>
                        </div>

                        {/* Price & Action */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-lg font-black text-[#0a192f] font-['Outfit',sans-serif]">
                              AED {product.price.toLocaleString()}
                            </div>
                            {product.originalPrice && (
                              <div className="text-xs text-slate-400 line-through -mt-1">
                                AED {product.originalPrice.toLocaleString()}
                              </div>
                            )}
                          </div>

                          <button
                            id={`add-btn-${product.id}`}
                            onClick={(e) => handleAddWithFeedback(product, e)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm cursor-pointer ${
                              isAdded
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#0a192f] hover:bg-slate-800 text-white active:scale-95'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-3.5 h-3.5 text-[#00d4ff]" />
                                <span>Add to Cart</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              /* LIST VIEW */
              <div className="space-y-4">
                {filteredProducts.map((product) => {
                  const isAdded = addedIds.includes(product.id);
                  const wish = isWishlisted(product.id);

                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct(product)}
                      className="group bg-white rounded-2xl border border-slate-200 hover:border-[#00d4ff] hover:shadow-md transition-all p-4 flex flex-col sm:flex-row items-center gap-4 cursor-pointer"
                    >
                      <div className="w-full sm:w-40 h-36 flex-shrink-0 bg-slate-50 rounded-xl p-3 flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="flex-1 space-y-2 text-left w-full">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-600 uppercase">{product.brand}</span>
                          <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span>{product.rating}</span>
                            <span className="text-slate-400">({product.reviewCount} reviews)</span>
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {product.name}
                        </h3>

                        <p className="text-xs text-slate-500 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-[11px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-medium">
                            {product.dubaiDelivery}
                          </span>
                          <span className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                            {product.warranty}
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 gap-3">
                        <div className="text-left sm:text-right">
                          <div className="text-xl font-black text-[#0a192f] font-['Outfit',sans-serif]">
                            AED {product.price.toLocaleString()}
                          </div>
                          {product.originalPrice && (
                            <div className="text-xs text-slate-400 line-through">
                              AED {product.originalPrice.toLocaleString()}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(product);
                            }}
                            className={`p-2.5 rounded-xl border cursor-pointer ${
                              wish ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-slate-200 text-slate-400 hover:text-rose-500'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${wish ? 'fill-rose-500' : ''}`} />
                          </button>

                          <button
                            onClick={(e) => handleAddWithFeedback(product, e)}
                            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                              isAdded ? 'bg-emerald-600 text-white' : 'bg-[#0a192f] hover:bg-slate-800 text-white'
                            }`}
                          >
                            <ShoppingCart className="w-4 h-4 text-[#00d4ff]" />
                            <span>{isAdded ? 'Added' : 'Add to Cart'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>

      </div>
    </section>
  );
};
