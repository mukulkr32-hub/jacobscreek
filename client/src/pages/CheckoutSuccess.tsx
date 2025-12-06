import { useEffect, useState } from "react";
import { Link } from "wouter";
import { CheckCircle, Package, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccess() {
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const orderId = searchParams.get("order_id");

    if (orderId) {
      fetch(`/api/orders/${orderId}`)
        .then(res => res.json())
        .then(data => {
          if (data.id) {
            setOrderDetails(data);
          } else if (data.error) {
            setError(data.error);
          } else {
            setError("Order not found");
          }
        })
        .catch(() => {
          setError("Failed to load order details");
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
      setError("No order ID found");
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-32 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-white/60">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 pb-32 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Something went wrong</h1>
          <p className="text-white/60 mb-6">{error}</p>
          <Link href="/cart">
            <Button className="bg-primary text-black font-bold">Back to Cart</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-32 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-6">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Order Placed!</h1>
        <p className="text-white/60 mb-8">
          Thank you for your order. We've sent a confirmation email to {orderDetails?.customerEmail}.
        </p>

        {orderDetails && (
          <div className="bg-card border border-white/5 p-6 rounded-2xl text-left mb-8">
            <h2 className="text-lg font-bold text-white mb-4">Order Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Order ID</span>
                <span className="text-white font-mono">{orderDetails.id?.slice(0, 8)}...</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Total</span>
                <span className="text-primary font-bold">₹{orderDetails.totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Payment</span>
                <span className="text-white">Cash on Delivery</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Status</span>
                <span className="text-yellow-400 capitalize">{orderDetails.status}</span>
              </div>
            </div>
          </div>
        )}

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
          <p className="text-white/80 text-sm">
            Pay <strong className="text-primary">₹{orderDetails?.totalAmount}</strong> when you receive your order. Our delivery partner will contact you soon!
          </p>
        </div>

        <div className="space-y-3">
          <Link href="/shop">
            <Button className="w-full bg-primary text-black font-bold h-12">
              Continue Shopping <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5 h-12">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
