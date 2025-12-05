import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_roasted_makhana_and_nuts_in_a_wooden_bowl.png";
import floatMakhana from "@assets/generated_images/single_roasted_makhana_floating.png";
import floatChili from "@assets/generated_images/floating_chili_pepper_and_leaf.png";
import { useTheme } from "@/lib/theme-context";

export function Hero() {
  const { theme } = useTheme();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -80]);
  const y3 = useTransform(scrollY, [0, 300], [0, 40]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Abstract Background Elements */}
      {theme === "premium" ? (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8),transparent_70%)] pointer-events-none -z-10" />
      ) : (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div 
               className="absolute top-20 left-10 w-64 h-64 rounded-full bg-accent/20 blur-3xl"
               animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
               transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div 
               className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
               animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
               transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />
        </div>
      )}
      
      <div className="container mx-auto px-7 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 text-left relative"
          >
             {/* Floating Elements for Fun Theme */}
             {theme === "fun" && (
                <motion.img 
                  src={floatMakhana} 
                  style={{ y: y1 }}
                  className="absolute -top-20 -left-20 w-24 h-24 opacity-80 drop-shadow-xl hidden md:block pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
             )}

            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8 ${theme === "premium" ? "bg-white/60 backdrop-blur-sm border-foreground/5" : "bg-accent text-accent-foreground border-accent font-bold shadow-lg rotate-2"}`}>
              <span className={`w-2 h-2 rounded-full animate-pulse ${theme === "premium" ? "bg-primary" : "bg-white"}`} />
              <span className="text-xs font-bold tracking-widest uppercase">
                {theme === "premium" ? "Premium Harvest" : "Loud Crunch. Zero Guilt."}
              </span>
            </div>

            <h1 className={`font-serif text-6xl md:text-7xl lg:text-8xl font-medium text-foreground leading-[0.95] tracking-tighter mb-8 ${theme === "fun" ? "drop-shadow-sm" : ""}`}>
              {theme === "premium" ? (
                <>
                  Delicately <br />
                  <span className="italic text-primary/90">roasted.</span> <br />
                  Wholesome.
                </>
              ) : (
                <>
                  Snack Happy. <br />
                  <span className="text-primary">Pop Loud.</span> <br />
                  Repeat.
                </>
              )}
            </h1>
            
            <p className="text-foreground/70 text-lg md:text-xl leading-relaxed max-w-lg mb-10 text-balance font-medium">
              Maeri brings you homemade snacks crafted with love — roasted makhana, sattu puffs and artisan nut mixes. Clean ingredients, honest flavour.
            </p>
            
            <div className="flex items-center gap-6">
              <motion.a 
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex h-14 items-center justify-center rounded-full px-10 text-base font-bold shadow-xl transition-all ${theme === "premium" ? "bg-foreground text-background hover:bg-foreground/90" : "bg-primary text-white hover:bg-primary/90 shadow-primary/30"}`}
              >
                Shop Collection
              </motion.a>
              <a href="#about" className="text-foreground font-bold underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground transition-all">
                Our Story
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: theme === "fun" ? 3 : 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="md:col-span-5 relative"
          >
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="Homemade snacks bowl" 
                className={`w-full aspect-[4/5] object-cover shadow-2xl transform transition-transform duration-700 ${theme === "premium" ? "rounded-2xl hover:scale-[1.01]" : "rounded-[2rem] border-4 border-white rotate-2 hover:rotate-0"}`}
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className={`absolute -bottom-8 -left-8 p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1)] max-w-[220px] ${theme === "premium" ? "bg-[#FAF7F2] rounded-xl border border-white/50" : "bg-accent text-accent-foreground rounded-full border-4 border-white -rotate-6"}`}
              >
                <p className={`font-serif text-3xl font-italic mb-1 ${theme === "premium" ? "text-primary" : "text-[#6a3d09] not-italic font-black"}`}>100%</p>
                <p className={`text-xs font-bold uppercase tracking-wider ${theme === "premium" ? "text-foreground/60" : "text-[#6a3d09]/80"}`}>Natural Ingredients<br/>No Preservatives</p>
              </motion.div>

              {/* Floating Elements */}
              <motion.img 
                src={floatChili}
                style={{ y: y2 }}
                className="absolute -right-12 top-20 w-20 h-20 drop-shadow-lg z-20 hidden md:block"
                animate={{ rotate: -15 }}
              />
               <motion.img 
                src={floatMakhana}
                style={{ y: y3 }}
                className="absolute -left-8 bottom-40 w-16 h-16 drop-shadow-lg z-20 hidden md:block"
              />
            </div>
            
            {/* Decorative Blur Behind */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] blur-[100px] -z-10 ${theme === "premium" ? "bg-primary/10" : "bg-accent/30"}`} />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
