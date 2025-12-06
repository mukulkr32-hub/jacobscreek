import { products } from "@/lib/products";
import { ProductCard3D } from "@/components/ProductCard3D";
import { useState } from "react";

const categories = ["All", "Makhana", "Popcorn", "Rice Sheet", "Peanuts"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-6">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-12 text-center tracking-tighter">
          THE <span className="text-primary">STASH</span>
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-lg font-bold transition-all border-2 ${
                activeCategory === cat 
                  ? "bg-white text-black border-white" 
                  : "bg-transparent text-white border-white/20 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <ProductCard3D key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
