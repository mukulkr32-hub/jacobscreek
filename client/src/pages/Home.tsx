import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { products } from "@/lib/products";
import { ProductCard3D } from "@/components/ProductCard3D";
import mascotFlying from "@assets/generated_images/cute_3d_makhana_mascot_with_cloak_on_black.png";
import mascotPopcorn from "@assets/generated_images/cute_3d_popcorn_mascot_flying_on_black.png";
import mascotRice from "@assets/generated_images/cute_3d_rice_sheet_mascot_flying_on_black.png";
import { ArrowRight, Star, ChevronRight, Play } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const [isVideoMode, setIsVideoMode] = useState(false);
  
  // Mouse movement effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const categories = ["Makhana", "Popcorn", "Rice Sheet"];

  return (
    <div className="overflow-hidden bg-background">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-black">
        {/* Background - Solid Black to match image */}
        <div className="absolute inset-0 bg-black z-0" />
        
        {/* Subtle animated stars/dust instead of gradient to keep black base */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] animate-pulse" />

        <div className="container mx-auto px-6 relative z-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary font-bold uppercase tracking-widest text-xs mb-8">
              <Star className="w-3 h-3 fill-primary" />
              New Drop 2025
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.9] mb-8 tracking-tighter pb-2">
              BOLD <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500 pr-4">CRUNCH</span> <br/>
              ONLY.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
              The future of snacking is here. Premium roasted foxnuts, gourmet popcorn, and artisanal rice sheets. 
            </p>
            <div className="flex gap-6">
              <Link href="/shop">
                <a className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all shadow-[0_0_40px_rgba(255,87,34,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                  Shop Now
                </a>
              </Link>
              <button 
                onClick={() => setIsVideoMode(!isVideoMode)}
                className="flex items-center gap-2 text-white font-bold hover:text-primary transition-colors group"
              >
                {isVideoMode ? "Close Party" : "Watch Video"} 
                <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all ${isVideoMode ? "bg-primary text-white border-primary" : ""}`}>
                  {isVideoMode ? "×" : "▶"}
                </div>
              </button>
            </div>
          </motion.div>

          {/* Flying Mascot - Dynamic Movement */}
          <motion.div 
            style={{ y: y1 }} 
            className="relative hidden md:block h-[600px] w-full"
            animate={{ 
              x: mousePosition.x * -1, 
              y: mousePosition.y * -1 
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            {/* Main Mascot - Makhana */}
            <motion.img 
              src={mascotFlying} 
              alt="Flying Makhana Mascot" 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[500px] z-10 pointer-events-none"
              initial={{ y: 100, opacity: 0, rotate: -10 }}
              animate={{ 
                y: [0, -20, 0], 
                rotate: [0, 2, -2, 0],
                opacity: 1,
                scale: isVideoMode ? 0.75 : 1,
                x: isVideoMode ? -40 : 0
              }}
              transition={{ 
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.8, ease: "anticipate" },
                x: { duration: 0.8, ease: "anticipate" }
              }}
            />

            {/* Joining Mascots */}
            <AnimatePresence>
              {isVideoMode && (
                <>
                  {/* Popcorn Mascot entering from right - Smoother float */}
                  <motion.img 
                    src={mascotPopcorn} 
                    alt="Popcorn Mascot" 
                    className="absolute top-20 right-10 w-32 z-20 pointer-events-none drop-shadow-[0_0_30px_rgba(255,255,0,0.2)]"
                    initial={{ x: 100, opacity: 0, rotate: 15, scale: 0.8 }}
                    animate={{ 
                        x: 0, 
                        opacity: 1, 
                        rotate: -5, 
                        scale: 1,
                        y: [0, 15, 0] 
                    }}
                    exit={{ x: 100, opacity: 0, transition: { duration: 0.5 } }}
                    transition={{ 
                      x: { type: "spring", stiffness: 40, damping: 15 },
                      opacity: { duration: 0.8 },
                      scale: { duration: 0.8 },
                      y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                    }}
                  />

                  {/* Rice Sheet Mascot entering from bottom left - Smoother float */}
                  <motion.img 
                    src={mascotRice} 
                    alt="Rice Sheet Mascot" 
                    className="absolute bottom-20 left-20 w-40 z-0 pointer-events-none drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                    initial={{ x: -100, y: 50, opacity: 0, rotate: -15, scale: 0.8 }}
                    animate={{ 
                        x: 0, 
                        y: [0, -15, 0], 
                        opacity: 1, 
                        rotate: 5, 
                        scale: 1 
                    }}
                    exit={{ x: -100, opacity: 0, transition: { duration: 0.5 } }}
                    transition={{ 
                      x: { type: "spring", stiffness: 40, damping: 15 },
                      opacity: { duration: 0.8 },
                      scale: { duration: 0.8 },
                      y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }
                    }}
                  />
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIZED SECTIONS */}
      {categories.map((category, i) => {
        const categoryProducts = products.filter(p => p.category === category);
        return (
          <section key={category} className={`py-20 relative ${i % 2 === 0 ? "bg-background" : "bg-secondary/30"}`}>
            <div className="container mx-auto px-6">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="w-12 h-[2px] bg-primary"></span>
                    <span className="text-primary font-bold uppercase tracking-widest text-sm">Collection 0{i+1}</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-black text-white uppercase">{category}</h2>
                </div>
                <Link href="/shop">
                  <a className="hidden md:flex items-center gap-2 text-muted-foreground font-bold hover:text-primary transition-colors group">
                    View All <ChevronRight className="group-hover:translate-x-2 transition-transform w-5 h-5" />
                  </a>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {categoryProducts.map((product, idx) => (
                  <ProductCard3D key={product.id} product={product} index={idx} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* BIG BANNER */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
           <h2 className="text-[10vw] font-black text-white leading-none mb-8">ZERO GUILT</h2>
           <p className="text-2xl md:text-3xl font-bold text-black max-w-3xl mx-auto mb-12">
             Roasted to perfection. No trans fats. 100% Premium ingredients. Snacking evolved.
           </p>
           <Link href="/shop">
             <a className="inline-block bg-black text-white px-12 py-6 rounded-full font-black text-2xl hover:scale-105 transition-transform border-4 border-transparent hover:border-white">
               GET CRUNCHING
             </a>
           </Link>
        </div>
      </section>
    </div>
  );
}
