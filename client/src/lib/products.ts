import velvetImg from "@assets/generated_images/creamy_yogurt_makhana.png";
import onionImg from "@assets/generated_images/golden_onion_makhana.png";
import emberImg from "@assets/generated_images/spicy_peri_peri_makhana.png";
import tomatoImg from "@assets/generated_images/spiced_tomato_rice_sheets.png";
import saltImg from "@assets/generated_images/classic_salt_rice_sheets.png";
import cheeseImg from "@assets/generated_images/cheese_popcorn.png";
import caramelImg from "@assets/generated_images/caramel_popcorn.png";
import butterImg from "@assets/generated_images/butter_popcorn.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
  category: 'Makhana' | 'Rice Sheet' | 'Popcorn';
  image: string;
  color: string; // For bold UI accents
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
    color: "#F5F5DC", // Beige
    sellingPoints: ["Probiotic Goodness", "Slow Roasted", "Gluten Free"]
  },
  { 
    id: "p-onion", 
    name: "Makhana — Onion Gold", 
    price: 50, 
    category: 'Makhana',
    desc: "Savory fried-onion flavor with a satisfying crunch.", 
    image: onionImg,
    color: "#DAA520", // GoldenRod
    sellingPoints: ["Bold Savory Taste", "High Fiber", "Zero Trans Fat"]
  },
  { 
    id: "p-ember", 
    name: "Makhana — Hot Ember", 
    price: 55, 
    category: 'Makhana',
    desc: "Crisp roasted makhana dusted with spicy peri-peri seasoning.", 
    image: emberImg,
    color: "#FF4500", // OrangeRed
    sellingPoints: ["Fiery Kick", "Protein Packed", "No Artificial Colors"]
  },
  { 
    id: "p-tomato-sheet", 
    name: "Rice Sheet — Spiced Tomato", 
    price: 45, 
    category: 'Rice Sheet',
    desc: "Tangy spanish tomato seasoning on fragile rice sheets.", 
    image: tomatoImg,
    color: "#FF6347", // Tomato
    sellingPoints: ["Ultra Thin", "Air Fried", "100% Vegan"]
  },
  { 
    id: "p-salt-sheet", 
    name: "Rice Sheet — Classic Salt", 
    price: 40, 
    category: 'Rice Sheet',
    desc: "Paper-thin rice crisps, lightly salted. Light as air.", 
    image: saltImg,
    color: "#E0FFFF", // LightCyan
    sellingPoints: ["Only 3 Ingredients", "Light Snacking", "Low Calorie"]
  },
  { 
    id: "p-cheese-pop", 
    name: "Popcorn — Cheese Blast", 
    price: 65, 
    category: 'Popcorn',
    desc: "Bold cheddar cheese flavor on fluffy popcorn.", 
    image: cheeseImg,
    color: "#FFA500", // Orange
    sellingPoints: ["Real Cheddar", "Movie Theater Style", "Non-GMO Corn"]
  },
  { 
    id: "p-caramel-pop", 
    name: "Popcorn — Caramel Crunch", 
    price: 70, 
    category: 'Popcorn',
    desc: "Crunchy caramel-coated popcorn with a hint of salt.", 
    image: caramelImg,
    color: "#D2691E", // Chocolate
    sellingPoints: ["Handcrafted Caramel", "Sweet & Salty", "Preservative Free"]
  },
  { 
    id: "p-butter-pop", 
    name: "Popcorn — Butter Classic", 
    price: 60, 
    category: 'Popcorn',
    desc: "Gourmet popped corn draped in rich, golden butter.", 
    image: butterImg,
    color: "#FFD700", // Gold
    sellingPoints: ["Farm Fresh Butter", "Classic Taste", "Whole Grain"]
  }
];
