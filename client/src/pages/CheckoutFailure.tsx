import { Link } from "wouter";
import { XCircle, ArrowRight, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutFailure() {
  const searchParams = new URLSearchParams(window.location.search);
  const reason = searchParams.get("reason") || "Payment could not be completed";

  return (
    <div className="min-h-screen pt-20 pb-32 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-6">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-red-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Payment Failed</h1>
        <p className="text-white/60 mb-8">
          {reason === "invalid_signature" 
            ? "Payment verification failed. Please try again."
            : reason === "payment_failed"
            ? "Your payment could not be processed. Please try again."
            : decodeURIComponent(reason)}
        </p>

        <div className="space-y-3">
          <Link href="/checkout">
            <Button className="w-full bg-primary text-black font-bold h-12">
              <RefreshCw className="w-4 h-4 mr-2" /> Try Again
            </Button>
          </Link>
          <Link href="/cart">
            <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5 h-12">
              Back to Cart
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="w-full text-white/60 hover:text-white h-12">
              <ArrowRight className="w-4 h-4 mr-2" /> Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
