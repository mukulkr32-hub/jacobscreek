import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, Menu, X, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop All" },
    { href: "/about", label: "Our Story" },
  ];

  const handleSearch = () => {
    toast.info("Search functionality coming soon!");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-white/10 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button onClick={() => setMobileOpen(true)} className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <Link href="/">
          <a className="font-serif text-3xl font-black tracking-tighter text-white flex items-center gap-2">
            MAERI<span className="text-primary">.</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${
                location === link.href ? "text-primary" : "text-white/80"
              }`}>
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleSearch}
            className="text-white/80 hover:text-primary transition-colors hidden sm:block"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <Link href="/admin">
            <button className="text-white/80 hover:text-primary transition-colors hidden sm:block">
              <User className="w-5 h-5" />
            </button>
          </Link>
          
          <Link href="/cart">
            <a className="relative group">
              <div className="bg-white text-black p-3 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <ShoppingCart className="w-5 h-5" />
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-black">
                  {cartCount}
                </span>
              )}
            </a>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-3xl font-black text-white">MAERI.</span>
              <button onClick={() => setMobileOpen(false)} className="text-white">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a onClick={() => setMobileOpen(false)} className="text-4xl font-serif font-bold text-white/90 hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </Link>
              ))}
              <Link href="/admin">
                <a onClick={() => setMobileOpen(false)} className="text-4xl font-serif font-bold text-white/90 hover:text-primary transition-colors flex items-center gap-4">
                  Login
                </a>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
