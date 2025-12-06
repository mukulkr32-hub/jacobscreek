import { motion } from "framer-motion";
import { Heart, Leaf, Star, Award, Users, Sparkles } from "lucide-react";

export default function OurStory() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary font-bold uppercase tracking-widest text-xs mb-8">
              <Heart className="w-3 h-3 fill-primary" />
              Our Journey
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-8">
              THE STORY OF{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-500">
                MAERI
              </span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              From a small kitchen to your snack bowl — crafted with passion, roasted with love.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">It Started With a Crunch</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Maeri was born from a simple belief: snacking should be both delicious and guilt-free. 
                What started as homemade makhana recipes shared among family and friends quickly grew 
                into something bigger.
              </p>
              <p className="text-white/60 text-lg leading-relaxed">
                We noticed how store-bought snacks were either tasty but unhealthy, or healthy but 
                boring. We decided to change that. Every batch of Maeri snacks is crafted to deliver 
                bold flavors without compromising on quality.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center border border-primary/20">
                <Sparkles className="w-32 h-32 text-primary/50" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-card border border-white/5 rounded-3xl p-12 mb-32"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">What We Stand For</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">100% Natural</h3>
                <p className="text-white/60">
                  No artificial colors, preservatives, or trans fats. Just pure, wholesome ingredients.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Premium Quality</h3>
                <p className="text-white/60">
                  We source the finest foxnuts, corn, and rice to create snacks that taste exceptional.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Made With Love</h3>
                <p className="text-white/60">
                  Every batch is handcrafted with care, just like homemade snacks should be.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-square bg-gradient-to-br from-yellow-500/20 to-primary/5 rounded-3xl flex items-center justify-center border border-yellow-500/20">
                <Award className="w-32 h-32 text-yellow-500/50" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-4xl font-bold text-white mb-6">Our Promise</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                When you choose Maeri, you're choosing more than just a snack. You're choosing 
                transparency, quality, and a commitment to your well-being.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Small-batch roasting for perfect crunch
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Responsibly sourced ingredients
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Freshness sealed in every pack
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Family recipes, modern twist
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <Users className="w-6 h-6 text-primary" />
              <span className="text-white/60 text-lg">Join the Maeri family</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Ready to Experience the Crunch?
            </h2>
            <a
              href="/shop"
              className="inline-block bg-primary text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-[0_0_40px_rgba(255,87,34,0.4)]"
              data-testid="link-shop-from-story"
            >
              Explore Our Snacks
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
