import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useCart } from "@/lib/cart-context";
import { useTheme } from "@/lib/theme-context";
import { products } from "./ProductGrid"; 

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, cart } = useCart();
  const { theme, toggleTheme } = useTheme();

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
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "circOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-3 border-b border-foreground/5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-7 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group cursor-pointer">
          <span className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-none tracking-tight group-hover:opacity-80 transition-opacity">
            Maeri
          </span>
          {theme === "premium" ? (
             <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium hidden sm:block mt-1">
               Homemade • Natural • Premium
             </span>
          ) : (
             <span className="text-[10px] font-bold text-primary hidden sm:block mt-1">
               Snack Crunch • Bold & Fun!
             </span>
          )}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-8 bg-white/40 backdrop-blur-md px-8 py-3 rounded-full border border-white/40 shadow-sm">
            <a href="#products" className="text-sm font-bold text-foreground/80 hover:text-foreground tracking-wide transition-colors uppercase">
              Products
            </a>
            <a href="#about" className="text-sm font-bold text-foreground/80 hover:text-foreground tracking-wide transition-colors uppercase">
              About
            </a>
            <a href="#contact" className="text-sm font-bold text-foreground/80 hover:text-foreground tracking-wide transition-colors uppercase">
              Contact
            </a>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="group relative overflow-hidden bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-secondary/80 transition-all duration-300 shadow-md"
              title="Toggle Theme"
            >
              {theme === "premium" ? <Sparkles className="w-4 h-4" /> : <Palette className="w-4 h-4" />}
            </button>

            <button
              className="group relative overflow-hidden bg-foreground text-background font-bold px-6 py-3 rounded-full text-sm hover:bg-primary transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-primary/20"
              onClick={handleCartClick}
            >
              <span className="relative z-10 flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                <span>Cart ({cartCount})</span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 bg-secondary text-secondary-foreground rounded-full"
            >
              {theme === "premium" ? <Sparkles className="w-5 h-5" /> : <Palette className="w-5 h-5" />}
            </button>
            <button
              className="text-foreground p-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-7 h-7" />
            </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-background z-50 flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-4xl font-bold text-foreground">Maeri</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm">
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-serif text-foreground">
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors">Products</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors">About</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="mt-auto">
              <Button 
                className="w-full rounded-full bg-foreground text-background hover:bg-primary py-8 text-xl font-bold shadow-xl"
                onClick={() => {
                  handleCartClick();
                  setIsMobileMenuOpen(false);
                }}
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                Cart ({cartCount})
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
