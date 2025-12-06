import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import { Loader2 } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
  category: string;
  image: string;
  color?: string;
  sellingPoints?: string[];
  active?: boolean;
}

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data.filter((p: Product) => p.active !== false));
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <section id="products" className="py-20 md:py-32 relative">
      <div className="absolute top-1/3 right-0 w-1/3 h-full bg-gradient-to-l from-white/40 to-transparent -z-10" />

      <div className="container mx-auto px-7">
        <div className="mb-16 md:mb-24 max-w-2xl">
          <span className="block text-primary font-bold tracking-widest uppercase text-xs mb-4">Our Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
            Curated Flavours <br/>
            <span className="text-foreground/40 italic">for the mindful snacker.</span>
          </h2>
        </div>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p>No products available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-x-8 gap-y-8">
            {products.map((product, index) => (
              <ProductCard 
                key={product.id}
                id={product.id}
                title={product.name}
                price={product.price}
                description={product.desc}
                image={product.image}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
