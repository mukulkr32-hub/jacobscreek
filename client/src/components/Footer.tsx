import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-serif text-3xl font-bold">Maeri</h3>
            <p className="text-white/60 max-w-xs">
              Delicately roasted, naturally wholesome snacks crafted with love and tradition.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-accent">Contact & Orders</h4>
            <ul className="space-y-3 text-white/60">
              <li>hello@maeri.example</li>
              <li>+91-98765-43210</li>
              <li className="pt-2 text-xs opacity-50">FSSAI: Apply your number here</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-accent">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Maeri • Homemade Snacks</p>
          <div className="flex items-center gap-6">
            <p>Handcrafted in India</p>
            <Link href="/admin">
              <a className="font-bold text-primary hover:text-white transition-colors uppercase tracking-widest text-xs border border-primary/30 px-3 py-1 rounded-full hover:bg-primary hover:border-primary">
                Admin Login
              </a>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
