import { motion } from "framer-motion";
import aboutImage from "@assets/generated_images/traditional_roasting_process_in_a_kitchen.png";
import { Check } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-12 md:py-16 mt-6">
      <div className="container mx-auto px-7">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 bg-gradient-to-b from-white to-[#fbfbfb] p-8 rounded-xl shadow-[0_8px_30px_rgba(120,100,80,0.04)]">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Story</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Maeri started in a small kitchen with simple ingredients and a focus on flavour and nutrition. We roast, not fry — and keep every batch small to ensure freshness.
            </p>
            <ul className="space-y-3">
              {[
                "Small-batch home roasted",
                "Natural ingredients, no preservatives",
                "FSSAI compliant & hygienic packing"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium text-sm">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="w-full md:w-auto shrink-0">
            <img 
              src={aboutImage} 
              alt="Our kitchen" 
              className="w-full md:w-[320px] h-[240px] md:h-auto object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
