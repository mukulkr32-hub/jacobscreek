import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cart-context";
import { UserProvider } from "@/lib/user-context";
import { Layout } from "@/components/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import CheckoutSuccess from "@/pages/CheckoutSuccess";
import CheckoutFailure from "@/pages/CheckoutFailure";
import ProductDetail from "@/pages/ProductDetail";
import Admin from "@/pages/Admin";
import Account from "@/pages/Account";
import OurStory from "@/pages/OurStory";

function Router() {
  return (
    <Switch>
      {/* Admin Route - No Layout */}
      <Route path="/admin" component={Admin} />
      
      {/* Account Route - No Layout */}
      <Route path="/account" component={Account} />
      
      {/* Public Routes - With Layout */}
      <Route>
        <Layout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/shop" component={Shop} />
            <Route path="/cart" component={Cart} />
            <Route path="/checkout" component={Checkout} />
            <Route path="/checkout/success" component={CheckoutSuccess} />
            <Route path="/checkout/failure" component={CheckoutFailure} />
            <Route path="/product/:id" component={ProductDetail} />
            <Route path="/our-story" component={OurStory} />
            <Route component={NotFound} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster position="top-center" theme="dark" toastOptions={{
              style: { zIndex: 99999 }
            }} />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
