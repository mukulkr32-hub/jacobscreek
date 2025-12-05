import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useCart } from "@/lib/cart-context";

// We need access to the product list to map IDs to names for the alert
// Ideally this data should be in a shared store, but importing it here works for this mockup
import { products } from "./ProductGrid"; 

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, cart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCartClick = () => {
    const items = Object.keys(cart).map(id => {
      const p = products.find(x => x.id === id);
      return p ? `${p.name} x ${cart[id]}` : `Unknown Item (${id}) x ${cart[id]}`;
    });
    alert(items.length ? items.join('\n') : 'Cart empty');
  };

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm shadow-sm py-2"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-7 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group cursor-pointer">
          <span className="font-serif text-[28px] font-semibold text-foreground leading-none">
            Maeri
          </span>
          <span className="text-[12px] text-muted-foreground mt-1 font-medium">
            Homemade • Natural • Premium
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-foreground font-semibold hover:text-primary transition-colors">
            Products
          </a>
          <a href="#about" className="text-foreground font-semibold hover:text-primary transition-colors">
            About
          </a>
          <a href="#contact" className="text-foreground font-semibold hover:text-primary transition-colors">
            Contact
          </a>
          <button
            className="bg-transparent border border-foreground text-foreground font-semibold px-3 py-2 rounded-lg text-sm hover:bg-foreground hover:text-white transition-all flex items-center gap-2 cursor-pointer"
            onClick={handleCartClick}
          >
            <ShoppingCart className="w-4 h-4" />
            Cart ({cartCount})
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-background z-50 flex flex-col p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="font-serif text-2xl font-bold text-foreground">Maeri</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-lg font-semibold text-foreground">
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Products</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="mt-auto">
              <Button 
                className="w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-bold"
                onClick={() => {
                  handleCartClick();
                  setIsMobileMenuOpen(false);
                }}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Cart ({cartCount})
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
