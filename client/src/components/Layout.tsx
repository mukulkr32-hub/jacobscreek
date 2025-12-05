import { Header } from "./Header";
import { ReactNode } from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden">
      <Header />
      <main className="pt-20">
        {children}
      </main>
      
      <footer className="bg-secondary mt-20 py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h2 className="font-serif text-4xl font-black mb-6">MAERI<span className="text-primary">.</span></h2>
              <p className="text-muted-foreground max-w-md text-lg">
                Bold flavors for the bold snacker. Roasted perfection in every bite. No guilt, just pure crunch.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Shop</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="/shop" className="hover:text-primary transition-colors">All Snacks</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Bundles</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Gift Boxes</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="/about" className="hover:text-primary transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
            <p className="text-muted-foreground text-sm">© 2025 Maeri Snacks. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Instagram className="w-5 h-5 text-white/60 hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-white/60 hover:text-primary cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-white/60 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
