import { ProductCard } from "./ProductCard";
import makhanaImg from "@assets/generated_images/roasted_makhana_in_a_ceramic_bowl.png";
import sattuImg from "@assets/generated_images/sattu_puffs_in_an_artisan_bowl.png";
import nutMixImg from "@assets/generated_images/premium_roasted_nut_mix_on_marble.png";

// Replacing static data with the user's provided data structure
// Mapping their IDs and data to my existing image assets for better visuals
export const products = [
  { 
    id: "p-makhana", 
    name: "Maeri Roasted Makhana 100g", 
    price: 120, 
    desc: "Lightly roasted, crunchy, with a hint of ghee", 
    image: makhanaImg 
  },
  { 
    id: "p-sattu", 
    name: "Maeri Sattu Puff 50g", 
    price: 60, 
    desc: "Savory, healthy sattu puff snack", 
    image: sattuImg 
  },
  { 
    id: "p-nuts", 
    name: "Maeri Nut Mix 150g", 
    price: 220, 
    desc: "Almonds, peanuts & roasted seeds mix", 
    image: nutMixImg 
  }
];

export function ProductGrid() {
  return (
    <section id="products" className="py-12 md:py-20">
      <div className="container mx-auto px-7">
        <h2 className="font-serif text-[28px] text-foreground mb-6">Featured Snacks</h2>
        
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
