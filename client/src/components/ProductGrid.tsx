import { ProductCard } from "./ProductCard";
import velvetImg from "@assets/generated_images/yogurt_makhana_edge-to-edge.png";
import onionImg from "@assets/generated_images/onion_makhana_edge-to-edge.png";
import emberImg from "@assets/generated_images/peri-peri_makhana_edge-to-edge.png";
import tomatoImg from "@assets/generated_images/tomato_rice_sheets_edge-to-edge.png";
import saltImg from "@assets/generated_images/salt_rice_sheets_edge-to-edge.png";
import cheeseImg from "@assets/generated_images/cheese_popcorn_edge-to-edge.png";
import caramelImg from "@assets/generated_images/caramel_popcorn_edge-to-edge.png";
import butterImg from "@assets/generated_images/butter_popcorn_edge-to-edge.png";
import masalaPeanutImg from "@assets/generated_images/masala_peanuts_edge-to-edge.png";
import saltedPeanutImg from "@assets/generated_images/salted_peanuts_edge-to-edge.png";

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
  },
  { 
    id: "p-tomato-sheet", 
    name: "Rice Sheet — Spiced Tomato", 
    price: 45, 
    desc: "Tangy spanish tomato seasoning on fragile rice sheets. Bursting with zesty flavor.", 
    image: tomatoImg 
  },
  { 
    id: "p-salt-sheet", 
    name: "Rice Sheet — Classic Salt", 
    price: 40, 
    desc: "Paper-thin rice crisps, lightly salted. Light as air and incredibly addictive.", 
    image: saltImg 
  },
  { 
    id: "p-cheese-pop", 
    name: "Popcorn — Cheese Blast", 
    price: 65, 
    desc: "Bold cheddar cheese flavor on fluffy popcorn. Cheesy goodness in every bite.", 
    image: cheeseImg 
  },
  { 
    id: "p-caramel-pop", 
    name: "Popcorn — Caramel Crunch", 
    price: 70, 
    desc: "Crunchy caramel-coated popcorn. Sweet tooth satisfaction with a hint of salt.", 
    image: caramelImg 
  },
  { 
    id: "p-butter-pop", 
    name: "Popcorn — Butter Classic", 
    price: 60, 
    desc: "Gourmet popped corn draped in rich, golden butter. The ultimate comfort food.", 
    image: butterImg 
  },
  { 
    id: "p-masala-peanut", 
    name: "Peanuts — Masala Crunch", 
    price: 45, 
    desc: "Crunchy roasted peanuts coated with spicy Indian masala. A protein-packed powerhouse.", 
    image: masalaPeanutImg 
  },
  { 
    id: "p-salted-peanut", 
    name: "Peanuts — Classic Salted", 
    price: 40, 
    desc: "Perfectly roasted peanuts with just the right amount of salt. Simple and addictive.", 
    image: saltedPeanutImg 
  }
];

export function ProductGrid() {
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
      </div>
    </section>
  );
}
