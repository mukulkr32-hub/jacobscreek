import { motion } from "framer-motion";

export function Marquee() {
  return (
    <div className="relative flex overflow-hidden bg-primary text-primary-foreground py-4">
      <div className="animate-marquee whitespace-nowrap flex gap-8 items-center">
        {Array(10).fill("").map((_, i) => (
          <div key={i} className="flex items-center gap-8 text-lg md:text-xl font-bold uppercase tracking-wider">
            <span>Roasted Not Fried</span>
            <span className="w-2 h-2 bg-white rounded-full" />
            <span>Zero Trans Fat</span>
            <span className="w-2 h-2 bg-white rounded-full" />
            <span>Premium Quality</span>
            <span className="w-2 h-2 bg-white rounded-full" />
          </div>
        ))}
      </div>
      
      <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-8 items-center">
        {Array(10).fill("").map((_, i) => (
          <div key={i} className="flex items-center gap-8 text-lg md:text-xl font-bold uppercase tracking-wider">
             <span>Roasted Not Fried</span>
            <span className="w-2 h-2 bg-white rounded-full" />
            <span>Zero Trans Fat</span>
            <span className="w-2 h-2 bg-white rounded-full" />
            <span>Premium Quality</span>
            <span className="w-2 h-2 bg-white rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
