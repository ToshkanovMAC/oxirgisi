import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsApi } from "../services/api";

function buildStars(rating) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function FilterAccordion({ title, children, defaultOpen = true, noBorder = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`py-5 ${noBorder ? "" : "border-b border-gray-200"}`}>
      <button 
        onClick={() => setOpen(!open)} 
        className="flex w-full items-center justify-between font-bold text-[20px] cursor-pointer">
        {title}
        <svg 
          className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} 
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-[1000px] opacity-100 mt-5' : 'max-h-0 opacity-0 mt-0'}`}>
        {children}
      </div>
    </div>
  );
}

const MAX_PRICE = 200;

function SidebarFilters({ filterMeta, typeFilter, minPrice, maxPrice, colorFilter, sizeFilter, styleFilter, updateParams }) {
  return (
    <div className="space-y-1">
      <div className="border-b border-gray-200 pb-5 space-y-4">
        <button onClick={() => updateParams({ type: "all", page: 1 })} className={`flex justify-between items-center w-full text-left ${typeFilter === "all" ? "font-bold text-black" : "text-black/60"}`}>
          All <span>›</span>
        </button>
        {filterMeta.types.map((type) => (
          <button key={type} onClick={() => updateParams({ type, page: 1 })} className={`flex justify-between items-center w-full text-left ${typeFilter === type ? "font-bold text-black" : "text-black/60"}`}>
            {type} <span>›</span>
          </button>
        ))}
      </div>

      <FilterAccordion title="Price">
        <div className="px-2 pt-2 pb-4">
          <div className="relative h-1.5 bg-[#F0F0F0] rounded-full mt-2 mx-1">
             <div className="absolute h-full bg-black rounded-full" style={{ left: `${(minPrice/MAX_PRICE)*100}%`, right: `${100 - (maxPrice/MAX_PRICE)*100}%` }} />
             <input type="range" min={0} max={MAX_PRICE} value={minPrice} onChange={(e) => updateParams({ "price-from": Math.min(Number(e.target.value), maxPrice - 1), page: 1 })} className="absolute w-full appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:rounded-full pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto -top-1.5" />
             <input type="range" min={0} max={MAX_PRICE} value={maxPrice} onChange={(e) => updateParams({ "price-to": Math.max(Number(e.target.value), minPrice + 1), page: 1 })} className="absolute w-full appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:rounded-full pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto -top-1.5" />
          </div>
          <div className="flex justify-between text-sm font-bold text-black mt-4">
            <span>${minPrice}</span>
            <span>${maxPrice}</span>
          </div>
        </div>
      </FilterAccordion>

      <FilterAccordion title="Colors">
        <div className="flex flex-wrap gap-4 pt-2">
          {filterMeta.colors.map((color) => (
            <button key={color} onClick={() => updateParams({ colors: colorFilter === color ? "" : color, page: 1 })} className={`h-[37px] w-[37px] rounded-full border border-gray-200 flex items-center justify-center transition-all ${colorFilter === color ? "ring-[3px] ring-offset-2 ring-black" : "hover:ring-2 hover:ring-offset-1 hover:ring-black/20"}`} style={{ backgroundColor: color?.startsWith('#') ? color : `#${color}` }}>
              {colorFilter === color && <span className="text-white drop-shadow-md text-xl">✓</span>}
            </button>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Size">
        <div className="flex flex-wrap gap-2 pt-2">
          {filterMeta.sizes.map((size) => (
            <button key={size} onClick={() => updateParams({ size: sizeFilter === size ? "" : size, page: 1 })} className={`rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${sizeFilter === size ? "bg-black text-white font-medium" : "bg-[#F0F0F0] text-black/60 hover:bg-black/90 hover:text-white"}`}>
              {size}
            </button>
          ))}
        </div>
      </FilterAccordion>
      
      <FilterAccordion title="Dress Style" noBorder>
        <div className="space-y-4 pt-2">
          <button onClick={() => updateParams({ "dress-style": "all", page: 1 })} className={`flex justify-between items-center w-full text-left ${styleFilter === "all" ? "font-bold text-black" : "text-black/60"}`}>
            All <span>›</span>
          </button>
          {filterMeta.styles.map((style) => (
            <button key={style} onClick={() => updateParams({ "dress-style": style, page: 1 })} className={`flex justify-between items-center w-full text-left ${styleFilter === style ? "font-bold text-black" : "text-black/60"}`}>
              {style} <span>›</span>
            </button>
          ))}
        </div>
      </FilterAccordion>
    </div>
  );
}

export default function ShopCasual() {
  const { params } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilter, setShowFilter] = useState(false);

  const styleFromRoute = useMemo(() => {
    const raw = String(params || "casual").trim();
    return raw ? raw[0].toUpperCase() + raw.slice(1).toLowerCase() : "Casual";
  }, [params]);

  const getParam = (key, defaultVal) => searchParams.get(key) || defaultVal;
  const typeFilter = getParam("type", "all");
  const colorFilter = getParam("colors", "");
  const sizeFilter = getParam("size", "");
  const styleFilter = getParam("dress-style", "all");
  const sortBy = getParam("sort", "most-popular");
  const page = parseInt(getParam("page", "1"), 10);
  const minPrice = parseInt(getParam("price-from", "0"), 10);
  const maxPrice = parseInt(getParam("price-to", MAX_PRICE.toString()), 10);
  const perPage = 9;

  const updateParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === "all" || (k === "page" && v === 1) || 
          (k === "sort" && v === "most-popular") ||
          (k === "price-from" && v === 0) || (k === "price-to" && v === MAX_PRICE)) {
        newParams.delete(k);
      } else {
        newParams.set(k, v.toString());
      }
    });
    setSearchParams(newParams);
  };
  const { data: filterMeta = { types: [], sizes: [], styles: [], colors: [] } } = useQuery({
    queryKey: ['filterMeta'],
    queryFn: async () => {
      const res = await fetchProductsApi({ params: { limit: 1000 } });
      const items = res.products || res;
      return {
        types: [...new Set(items.map((p) => p.type).filter(Boolean))],
        sizes: [...new Set(items.map((p) => p.size).filter(Boolean))],
        styles: [...new Set(items.map((p) => p.dressStyle).filter(Boolean))],
        colors: [...new Set(items.flatMap((p) => p.colors || []).filter(Boolean))],
      };
    },
    staleTime: 5 * 60 * 1000,
  });

  const { data: allProducts = [], isLoading, error } = useQuery({
    queryKey: ['products_all'],
    queryFn: async () => {
      const res = await fetchProductsApi({ params: { limit: 1000 } });
      return res.products || res;
    },
    staleTime: 5 * 60 * 1000,
  });

  const processedProducts = useMemo(() => {
    let filtered = allProducts.filter(item => {
      const p = Number(item.price || 0);
      const finalPrice = p - (p * Number(item.discount || 0)) / 100;
      if (finalPrice < minPrice || finalPrice > maxPrice) return false;

      if (typeFilter !== "all" && item.type !== typeFilter) return false;

      if (colorFilter && (!item.colors || !item.colors.includes(colorFilter))) return false;

      if (sizeFilter && item.size !== sizeFilter) return false;

      if (styleFilter !== "all" && item.dressStyle !== styleFilter) return false;

      return true;
    });

    if (sortBy === "price-low") {
      filtered.sort((a, b) => {
        const pa = (a.price || 0) * (1 - (a.discount || 0)/100);
        const pb = (b.price || 0) * (1 - (b.discount || 0)/100);
        return pa - pb;
      });
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => {
        const pa = (a.price || 0) * (1 - (a.discount || 0)/100);
        const pb = (b.price || 0) * (1 - (b.discount || 0)/100);
        return pb - pa;
      });
    } else if (sortBy === "recently-added") {
      filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    } else if (sortBy === "starts") {
      filtered.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    }

    return filtered;
  }, [allProducts, minPrice, maxPrice, typeFilter, colorFilter, sizeFilter, styleFilter, sortBy]);

  const totalCount = processedProducts.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / perPage));
  const currentPage = Math.min(page, pageCount);
  const products = processedProducts.slice((currentPage - 1) * perPage, currentPage * perPage);

  const renderCard = (item) => {
    const price = Number(item.price || 0);
    const discount = Number(item.discount || item.discountPercentage || 0);
    const finalPrice = price - (price * discount) / 100;
    const rating = Number(item.rating || 4.5);
    
    return (
      <article key={item._id || item.id} className="cursor-pointer group flex flex-col gap-2" onClick={() => navigate(`/product/${item._id || item.id}`)}>
        <div className="mb-2 bg-[#F0EEED] rounded-[20px] aspect-square overflow-hidden flex items-center justify-center p-4">
          <img src={item.thumbnail || item.pictures?.[0]} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="font-bold text-base md:text-[20px] leading-tight truncate capitalize">{item.name || item.title}</h3>
        <div className="flex items-center gap-2">
          <span className="text-[#f5b301] text-[18px]">{buildStars(rating)}</span>
          <span className="text-sm text-black/60">{rating.toFixed(1)}/<span className="text-black/60">5</span></span>
        </div>
        <div className="flex items-center gap-2.5 mt-1">
          <span className="font-bold text-xl md:text-[24px] text-black">${finalPrice.toFixed(0)}</span>
          {discount > 0 && (
            <div className="flex items-center gap-2.5">
              <span className="text-black/40 line-through font-bold text-xl md:text-[24px]">${price.toFixed(0)}</span>
              <span className="bg-[#FF3333]/10 text-[#FF3333] text-[10px] md:text-xs px-3 py-1 rounded-full font-medium">-{discount}%</span>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 lg:px-[100px] py-10 lg:py-16">
      <div className="mb-8 text-sm text-black/60 flex items-center gap-2">
        <Link to="/" className="hover:text-black">Home</Link> <span>&gt;</span> <span className="text-black">{styleFromRoute}</span>
      </div>

      <div className="grid lg:grid-cols-[295px_1fr] gap-6 lg:gap-8">
        
        <aside className="hidden lg:block border border-gray-200 rounded-[20px] p-6 h-fit sticky top-24">
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200">
            <h3 className="text-[20px] font-bold">Filters</h3>
            <button className="text-black/60 hover:text-black transition-colors" onClick={() => navigate(`/category/${params}`)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#F0F0F0"/>
                <path d="M15 9L9 15M9 9L15 15" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <SidebarFilters
            filterMeta={filterMeta}
            typeFilter={typeFilter}
            minPrice={minPrice}
            maxPrice={maxPrice}
            colorFilter={colorFilter}
            sizeFilter={sizeFilter}
            styleFilter={styleFilter}
            updateParams={updateParams}/>
          <button className="mt-8 w-full py-4 bg-black text-white hover:bg-black/90 transition-colors rounded-full font-medium" onClick={() => updateParams({})}>Apply Filter</button>
        </aside>

        <div>
          <div className="mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-[32px] font-bold hidden lg:block">{styleFromRoute}</h1>
            
            <div className="flex items-center justify-between lg:justify-end gap-3 w-full lg:w-auto">
              <h1 className="text-[28px] font-bold lg:hidden">{styleFromRoute}</h1>
              
              <div className="flex items-center gap-3">
                <p className="text-black/60 hidden sm:block">
                  Showing {totalCount === 0 ? 0 : (currentPage - 1) * perPage + 1}-{Math.min(currentPage * perPage, totalCount)} of {totalCount} Products
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-black/60 hidden sm:block">Sort by:</span>
                  <select value={sortBy} onChange={(e) => updateParams({ sort: e.target.value, page: 1 })} className="bg-transparent font-bold cursor-pointer outline-none border-none custom-select">
                    <option value="most-popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="starts">Top Rated</option>
                    <option value="recently-added">Recently Added</option>
                  </select>
                </div>
                
                <button className="w-10 h-10 rounded-full bg-[#F0F0F0] flex items-center justify-center lg:hidden" onClick={() => setShowFilter(true)}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 6H20M7 12H17M10 18H14" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <p className="text-black/60 sm:hidden">
              Showing {totalCount === 0 ? 0 : (currentPage - 1) * perPage + 1}-{Math.min(currentPage * perPage, totalCount)} of {totalCount} Products
            </p>
          </div>

          {isLoading ? (
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
               {[...Array(6)].map((_, i) => (
                 <div key={i} className="animate-pulse">
                   <div className="bg-gray-200 aspect-square rounded-[20px] mb-4"></div>
                   <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                   <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                 </div>
               ))}
             </div>
          ) : error ? (
            <p className="border border-gray-200 rounded-[20px] p-8 text-center text-red-500 font-bold">Failed to load products.</p>
          ) : products.length === 0 ? (
            <div className="border border-gray-200 rounded-[20px] py-16 px-4 text-center">
              <p className="text-xl font-bold text-black/60">No products found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
              {products.map(renderCard)}
            </div>
          )}

          {pageCount > 1 && (
            <div className="mt-10 lg:mt-16 flex items-center justify-between border-t border-gray-200 pt-5">
              <button disabled={currentPage <= 1} onClick={() => updateParams({ page: Math.max(1, currentPage - 1) })} className="flex items-center gap-2 rounded-[8px] border border-gray-200 px-3.5 py-2 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.8333 7H1.16666M1.16666 7L6.99999 12.8333M1.16666 7L6.99999 1.16666" stroke="black" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Previous
              </button>
              
              <div className="flex gap-1 hidden sm:flex">
                {[...Array(pageCount)].map((_, i) => {
                  const pNum = i + 1;
                  if (pageCount > 7 && pNum !== 1 && pNum !== pageCount && (pNum < currentPage - 1 || pNum > currentPage + 1)) {
                     if (pNum === currentPage - 2 || pNum === currentPage + 2) return <span key={pNum} className="px-2 pt-2 text-black/50">...</span>;
                     return null;
                  }
                  return (
                    <button key={pNum} onClick={() => updateParams({ page: pNum })} className={`w-10 h-10 rounded-[8px] font-medium transition-colors ${currentPage === pNum ? "bg-black text-white" : "text-black/60 hover:bg-gray-100"}`}>
                      {pNum}
                    </button>
                  );
                })}
              </div>

              <button disabled={currentPage >= pageCount} onClick={() => updateParams({ page: Math.min(pageCount, currentPage + 1) })} className="flex items-center gap-2 rounded-[8px] border border-gray-200 px-3.5 py-2 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50">
                Next
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.16666 7H12.8333M12.8333 7L6.99999 1.16666M12.8333 7L6.99999 12.8333" stroke="black" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {showFilter && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden flex justify-end">
          <div className="w-[85%] max-w-sm h-full bg-white flex flex-col shadow-xl">
            <div className="p-5 flex items-center justify-between border-b border-gray-200">
              <h3 className="text-2xl font-bold">Filters</h3>
              <button onClick={() => setShowFilter(false)} className="text-gray-500 hover:text-black">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-2">
              <SidebarFilters
                filterMeta={filterMeta}
                typeFilter={typeFilter}
                minPrice={minPrice}
                maxPrice={maxPrice}
                colorFilter={colorFilter}
                sizeFilter={sizeFilter}
                styleFilter={styleFilter}
                updateParams={updateParams}/>
            </div>
            
            <div className="p-5 border-t border-gray-200 bg-white">
              <button className="w-full h-14 rounded-full bg-black text-white font-bold text-lg hover:bg-black/90 transition-colors" onClick={() => setShowFilter(false)}>Apply Filter</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
