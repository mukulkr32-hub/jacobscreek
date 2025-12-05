import { ProductCard } from "./ProductCard";
import makhanaImg from "@assets/generated_images/roasted_makhana_in_a_ceramic_bowl.png";
import sattuImg from "@assets/generated_images/sattu_puffs_in_an_artisan_bowl.png";
import nutMixImg from "@assets/generated_images/premium_roasted_nut_mix_on_marble.png";

const products = [
  {
    id: 1,
    title: "Roasted Makhana",
    price: "$5.00",
    description: "Crunchy fox nuts roasted to perfection with a hint of sea salt and black pepper. A guilt-free superfood.",
    image: makhanaImg
  },
  {
    id: 2,
    title: "Sattu Puffs",
    price: "$4.50",
    description: "Light, airy, and packed with protein. These roasted gram flour puffs are seasoned with traditional spices.",
    image: sattuImg
  },
  {
    id: 3,
    title: "Artisan Nut Mix",
    price: "$8.00",
    description: "A premium blend of almonds, cashews, and pistachios, slow-roasted with a secret spice blend.",
    image: nutMixImg
  },
  // Duplicating to fill the grid for visual balance
  {
    id: 4,
    title: "Peri Peri Makhana",
    price: "$5.50",
    description: "Our classic roasted makhana with a spicy kick of peri peri seasoning.",
    image: makhanaImg
  }
];

export function ProductGrid() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent-foreground font-bold tracking-widest text-xs uppercase mb-3 block">Our Selection</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Featured Snacks</h2>
          <p className="text-muted-foreground text-lg">
            Wholesome ingredients, zero preservatives, and authentic flavours roasted in small batches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id}
              title={product.title}
              price={product.price}
              description={product.description}
              image={product.image}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
