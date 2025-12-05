import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group cursor-pointer">
          <span className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-tight group-hover:opacity-80 transition-opacity">
            Maeri
          </span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium hidden sm:block">
            Homemade • Natural • Premium
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#products" className="text-sm font-medium hover:text-primary transition-colors">
            Products
          </a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
            Our Story
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
            Contact
          </a>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-primary/20 hover:bg-primary/5 text-primary gap-2 font-medium transition-all hover:shadow-md"
            onClick={() => setCartCount(c => c + 1)}
          >
            <ShoppingCart className="w-4 h-4" />
            Cart ({cartCount})
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary"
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
              <span className="font-serif text-2xl font-bold text-primary">Maeri</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-primary" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-lg font-medium text-foreground/80">
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Products</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            </div>
            <div className="mt-auto">
              <Button 
                className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg"
                onClick={() => {
                  setCartCount(c => c + 1);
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
