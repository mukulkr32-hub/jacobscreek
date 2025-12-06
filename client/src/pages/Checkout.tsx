import { useState, useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { useUser } from "@/lib/user-context";
import { products } from "@/lib/products";
import { ArrowLeft, CreditCard, MapPin, User, Mail, Phone, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [razorpayKeyId, setRazorpayKeyId] = useState<string | null>(null);
  
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);

    fetch("/api/razorpay/config")
      .then(res => res.json())
      .then(data => {
        if (data.keyId) {
          setRazorpayKeyId(data.keyId);
        }
      })
      .catch(err => console.error("Failed to load Razorpay config:", err));

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const product = products.find(p => p.id === id);
    return product ? { ...product, quantity: qty } : null;
  }).filter(Boolean) as any[];

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-32">
        <div className="container mx-auto px-6 max-w-2xl text-center py-20">
          <h1 className="text-3xl font-bold text-white mb-4">Your cart is empty</h1>
          <Link href="/shop">
            <Button className="bg-primary text-black font-bold">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!name || !email || !address) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!razorpayLoaded || !razorpayKeyId) {
      toast.error("Payment system is loading. Please try again.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          shippingAddress: address,
        }),
      });

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        setIsLoading(false);
        return;
      }

      const options = {
        key: razorpayKeyId,
        amount: data.amount,
        currency: data.currency,
        name: "Maeri",
        description: "Premium Homemade Snacks",
        order_id: data.orderId,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch("/api/checkout/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              clearCart();
              setLocation(`/checkout/success?order_id=${response.razorpay_order_id}`);
            } else {
              toast.error(verifyData.error || "Payment verification failed");
            }
          } catch (err) {
            toast.error("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: name,
          email: email,
          contact: phone,
        },
        notes: {
          address: address,
        },
        theme: {
          color: "#FF5722",
        },
        modal: {
          ondismiss: function() {
            setIsLoading(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link href="/cart">
          <button className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </button>
        </Link>

        <h1 className="text-4xl md:text-5xl font-black text-white mb-8">CHECKOUT</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-card border border-white/5 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Contact Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-white/70">Full Name *</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="pl-10 bg-white/5 border-white/10 text-white"
                      data-testid="input-checkout-name"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-white/70">Email *</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="pl-10 bg-white/5 border-white/10 text-white"
                      data-testid="input-checkout-email"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-white/70">Phone</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="pl-10 bg-white/5 border-white/10 text-white"
                      data-testid="input-checkout-phone"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-white/5 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Shipping Address
              </h2>
              
              <div>
                <Label className="text-white/70">Full Address *</Label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your complete delivery address including city, state, and PIN code"
                  className="mt-1 w-full min-h-[100px] px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 outline-none"
                  data-testid="input-checkout-address"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="bg-card border border-white/5 p-6 rounded-2xl sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-black/50 rounded-lg p-1 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{item.name}</p>
                      <p className="text-white/40 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-white font-bold">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2 mb-6">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Shipping</span>
                  <span className="text-primary">FREE</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-white pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                disabled={isLoading || !name || !email || !address || !razorpayLoaded}
                className="w-full bg-primary text-black font-bold h-12 text-lg hover:bg-primary/90 disabled:opacity-50"
                data-testid="button-pay-now"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Pay ₹{total}
                  </>
                )}
              </Button>

              <p className="text-white/40 text-xs text-center mt-4">
                Pay securely with UPI, Cards, Netbanking & more
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
