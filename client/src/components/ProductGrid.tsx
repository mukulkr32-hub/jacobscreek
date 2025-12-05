import { ProductCard } from "./ProductCard";
import velvetImg from "@assets/generated_images/creamy_yogurt_coated_makhana.png";
import onionImg from "@assets/generated_images/golden_onion_flavored_makhana.png";
import emberImg from "@assets/generated_images/red_spicy_peri-peri_makhana.png";

// New Makhana Collection
export const products = [
  { 
    id: "p-velvet", 
    name: "Makhana — Velvet Yogurt", 
    price: 52, 
    desc: "Tangy yogurt and herb coating velveted onto premium foxnuts. A unique blend of sour creaminess.", 
    image: velvetImg 
  },
  { 
    id: "p-onion", 
    name: "Makhana — Onion Gold", 
    price: 50, 
    desc: "Savory fried-onion flavor with a satisfying crunch. The perfect mid-day snack for onion lovers.", 
    image: onionImg 
  },
  { 
    id: "p-ember", 
    name: "Makhana — Hot Ember (Peri-Peri)", 
    price: 55, 
    desc: "Crisp roasted makhana (foxnuts) dusted with spicy peri-peri seasoning. A fiery, crunchy delight.", 
    image: emberImg 
  }
];

export function ProductGrid() {
  return (
    <section id="products" className="py-12 md:py-20">
      <div className="container mx-auto px-7">
        <h2 className="font-serif text-[28px] text-foreground mb-6">Featured Flavours</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id}
              id={product.id}
              title={product.name}
              price={product.price}
              description={product.desc}
              image={product.image}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
