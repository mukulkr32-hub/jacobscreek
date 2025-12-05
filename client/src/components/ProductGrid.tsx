import { ProductCard } from "./ProductCard";
import makhanaImg from "@assets/generated_images/roasted_makhana_in_a_ceramic_bowl.png";
import sattuImg from "@assets/generated_images/sattu_puffs_in_an_artisan_bowl.png";
import nutMixImg from "@assets/generated_images/premium_roasted_nut_mix_on_marble.png";

const products = [
  {
    id: 1,
    title: "Roasted Makhana",
    price: "$5.00",
    description: "Crunchy fox nuts roasted to perfection with a hint of sea salt.",
    image: makhanaImg
  },
  {
    id: 2,
    title: "Sattu Puffs",
    price: "$4.50",
    description: "Light, airy, and packed with protein. Seasoned with spices.",
    image: sattuImg
  },
  {
    id: 3,
    title: "Artisan Nut Mix",
    price: "$8.00",
    description: "Premium blend of almonds, cashews, and pistachios.",
    image: nutMixImg
  },
  {
    id: 4,
    title: "Peri Peri Makhana",
    price: "$5.50",
    description: "Our classic roasted makhana with a spicy kick of peri peri.",
    image: makhanaImg
  },
  {
    id: 5,
    title: "Masala Cashews",
    price: "$9.00",
    description: "Whole cashews roasted with a special pepper masala blend.",
    image: nutMixImg
  },
  {
    id: 6,
    title: "Jaggery Peanuts",
    price: "$4.00",
    description: "Crunchy peanuts coated in organic jaggery and sesame seeds.",
    image: sattuImg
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
              title={product.title}
              price={product.price}
              description={product.description}
              image={product.image}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
