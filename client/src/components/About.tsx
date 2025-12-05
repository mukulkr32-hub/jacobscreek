import { motion } from "framer-motion";
import aboutImage from "@assets/generated_images/traditional_roasting_process_in_a_kitchen.png";
import { Check } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#FAF7F2] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src={aboutImage} 
                alt="Traditional roasting in kitchen" 
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/30 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">From our kitchen to your home.</h2>
            <div className="h-1 w-20 bg-primary mb-8" />
            
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Maeri started in a small kitchen with simple ingredients and a focus on flavour and nutrition. We believe snacking shouldn't come with guilt.
              </p>
              <p>
                That's why we <span className="text-primary font-medium">roast, not fry</span> — and keep every batch small to ensure freshness. No artificial flavors, no preservatives, just honest food.
              </p>
            </div>

            <ul className="mt-8 space-y-4">
              {[
                "Small-batch home roasted",
                "Natural ingredients, no preservatives",
                "FSSAI compliant & hygienic packing"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-6 h-6 rounded-full bg-accent/30 flex items-center justify-center text-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
