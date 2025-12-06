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

export interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
  category: 'Makhana' | 'Rice Sheet' | 'Popcorn' | 'Peanuts';
  image: string;
  color: string;
  sellingPoints?: string[];
}

export const products: Product[] = [
  { 
    id: "p-velvet", 
    name: "Makhana — Velvet Yogurt", 
    price: 52, 
    category: 'Makhana',
    desc: "Tangy yogurt and herb coating velveted onto premium foxnuts.", 
    image: velvetImg,
    color: "#F5F5DC",
    sellingPoints: ["Probiotic Goodness", "Slow Roasted", "Gluten Free"]
  },
  { 
    id: "p-onion", 
    name: "Makhana — Onion Gold", 
    price: 50, 
    category: 'Makhana',
    desc: "Savory fried-onion flavor with a satisfying crunch.", 
    image: onionImg,
    color: "#DAA520",
    sellingPoints: ["Bold Savory Taste", "High Fiber", "Zero Trans Fat"]
  },
  { 
    id: "p-ember", 
    name: "Makhana — Hot Ember", 
    price: 55, 
    category: 'Makhana',
    desc: "Crisp roasted makhana dusted with spicy peri-peri seasoning.", 
    image: emberImg,
    color: "#FF4500",
    sellingPoints: ["Fiery Kick", "Protein Packed", "No Artificial Colors"]
  },
  { 
    id: "p-tomato-sheet", 
    name: "Rice Sheet — Spiced Tomato", 
    price: 45, 
    category: 'Rice Sheet',
    desc: "Tangy spanish tomato seasoning on fragile rice sheets.", 
    image: tomatoImg,
    color: "#FF6347",
    sellingPoints: ["Ultra Thin", "Air Fried", "100% Vegan"]
  },
  { 
    id: "p-salt-sheet", 
    name: "Rice Sheet — Classic Salt", 
    price: 40, 
    category: 'Rice Sheet',
    desc: "Paper-thin rice crisps, lightly salted. Light as air.", 
    image: saltImg,
    color: "#E0FFFF",
    sellingPoints: ["Only 3 Ingredients", "Light Snacking", "Low Calorie"]
  },
  { 
    id: "p-cheese-pop", 
    name: "Popcorn — Cheese Blast", 
    price: 65, 
    category: 'Popcorn',
    desc: "Bold cheddar cheese flavor on fluffy popcorn.", 
    image: cheeseImg,
    color: "#FFA500",
    sellingPoints: ["Real Cheddar", "Movie Theater Style", "Non-GMO Corn"]
  },
  { 
    id: "p-caramel-pop", 
    name: "Popcorn — Caramel Crunch", 
    price: 70, 
    category: 'Popcorn',
    desc: "Crunchy caramel-coated popcorn with a hint of salt.", 
    image: caramelImg,
    color: "#D2691E",
    sellingPoints: ["Handcrafted Caramel", "Sweet & Salty", "Preservative Free"]
  },
  { 
    id: "p-butter-pop", 
    name: "Popcorn — Butter Classic", 
    price: 60, 
    category: 'Popcorn',
    desc: "Gourmet popped corn draped in rich, golden butter.", 
    image: butterImg,
    color: "#FFD700",
    sellingPoints: ["Farm Fresh Butter", "Classic Taste", "Whole Grain"]
  },
  { 
    id: "p-masala-peanut", 
    name: "Peanuts — Masala Crunch", 
    price: 45, 
    category: 'Peanuts',
    desc: "Crunchy roasted peanuts coated with spicy Indian masala.", 
    image: masalaPeanutImg,
    color: "#CD5C5C",
    sellingPoints: ["High Protein", "Spicy Kick", "100% Natural"]
  },
  { 
    id: "p-salted-peanut", 
    name: "Peanuts — Classic Salted", 
    price: 40, 
    category: 'Peanuts',
    desc: "Perfectly roasted peanuts with just the right amount of salt.", 
    image: saltedPeanutImg,
    color: "#DEB887",
    sellingPoints: ["Heart Healthy", "Protein Rich", "Zero Additives"]
  }
];
