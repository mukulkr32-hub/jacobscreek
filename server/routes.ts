import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateOtp, sendOtpEmail, sendOrderConfirmation } from "./email";
import { insertUserSchema, insertProductSchema, insertOrderSchema } from "@shared/schema";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";

const ADMIN_EMAIL = "admin@maeri.in";
const ADMIN_PASSWORD = "AMP@2025AMP";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/auth/send-otp", async (req, res) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== "string") {
        return res.status(400).json({ error: "Email is required" });
      }

      const otp = generateOtp();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await storage.createOtp({ email, otp, expiresAt });
      const sent = await sendOtpEmail(email, otp);

      if (!sent) {
        return res.status(500).json({ error: "Failed to send OTP" });
      }

      res.json({ success: true, message: "OTP sent to email" });
    } catch (error) {
      console.error("Send OTP error:", error);
      res.status(500).json({ error: "Failed to send OTP" });
    }
  });

  app.post("/api/auth/verify-otp", async (req, res) => {
    try {
      const { email, otp } = req.body;
      if (!email || !otp) {
        return res.status(400).json({ error: "Email and OTP are required" });
      }

      const validOtp = await storage.getValidOtp(email, otp);
      if (!validOtp) {
        return res.status(400).json({ error: "Invalid or expired OTP" });
      }

      await storage.markOtpVerified(validOtp.id);
      res.json({ success: true, message: "OTP verified" });
    } catch (error) {
      console.error("Verify OTP error:", error);
      res.status(500).json({ error: "Failed to verify OTP" });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, name, phone } = req.body;
      
      const parsed = insertUserSchema.safeParse({ email, password, name, phone });
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid registration data" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        name,
        phone
      });

      await storage.verifyUser(email);

      const { password: _, ...safeUser } = user;
      res.json({ success: true, user: safeUser });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        return res.json({
          success: true,
          user: {
            id: "admin",
            email: ADMIN_EMAIL,
            name: "Admin",
            role: "admin",
            verified: true
          }
        });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const { password: _, ...safeUser } = user;
      res.json({ success: true, user: safeUser });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      console.error("Get products error:", error);
      res.status(500).json({ error: "Failed to get products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Get product error:", error);
      res.status(500).json({ error: "Failed to get product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid product data", details: parsed.error });
      }
      const product = await storage.createProduct(parsed.data);
      res.json(product);
    } catch (error) {
      console.error("Create product error:", error);
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Update product error:", error);
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete product error:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  app.post("/api/products/seed", async (req, res) => {
    try {
      const seedProducts = [
        { 
          name: "Makhana — Velvet Yogurt", 
          price: 52, 
          category: "Makhana",
          desc: "Tangy yogurt and herb coating velveted onto premium foxnuts.", 
          image: "/assets/generated_images/creamy_yogurt_makhana.png",
          color: "#F5F5DC",
          sellingPoints: ["Probiotic Goodness", "Slow Roasted", "Gluten Free"]
        },
        { 
          name: "Makhana — Onion Gold", 
          price: 50, 
          category: "Makhana",
          desc: "Savory fried-onion flavor with a satisfying crunch.", 
          image: "/assets/generated_images/golden_onion_makhana.png",
          color: "#DAA520",
          sellingPoints: ["Bold Savory Taste", "High Fiber", "Zero Trans Fat"]
        },
        { 
          name: "Makhana — Hot Ember", 
          price: 55, 
          category: "Makhana",
          desc: "Crisp roasted makhana dusted with spicy peri-peri seasoning.", 
          image: "/assets/generated_images/spicy_peri_peri_makhana.png",
          color: "#FF4500",
          sellingPoints: ["Fiery Kick", "Protein Packed", "No Artificial Colors"]
        },
        { 
          name: "Rice Sheet — Spiced Tomato", 
          price: 45, 
          category: "Rice Sheet",
          desc: "Tangy spanish tomato seasoning on fragile rice sheets.", 
          image: "/assets/generated_images/spiced_tomato_rice_sheets.png",
          color: "#FF6347",
          sellingPoints: ["Ultra Thin", "Air Fried", "100% Vegan"]
        },
        { 
          name: "Rice Sheet — Classic Salt", 
          price: 40, 
          category: "Rice Sheet",
          desc: "Paper-thin rice crisps, lightly salted. Light as air.", 
          image: "/assets/generated_images/classic_salt_rice_sheets.png",
          color: "#E0FFFF",
          sellingPoints: ["Only 3 Ingredients", "Light Snacking", "Low Calorie"]
        },
        { 
          name: "Popcorn — Cheese Blast", 
          price: 65, 
          category: "Popcorn",
          desc: "Bold cheddar cheese flavor on fluffy popcorn.", 
          image: "/assets/generated_images/cheese_popcorn.png",
          color: "#FFA500",
          sellingPoints: ["Real Cheddar", "Movie Theater Style", "Non-GMO Corn"]
        },
        { 
          name: "Popcorn — Caramel Crunch", 
          price: 70, 
          category: "Popcorn",
          desc: "Crunchy caramel-coated popcorn with a hint of salt.", 
          image: "/assets/generated_images/caramel_popcorn.png",
          color: "#D2691E",
          sellingPoints: ["Handcrafted Caramel", "Sweet & Salty", "Preservative Free"]
        },
        { 
          name: "Popcorn — Butter Classic", 
          price: 60, 
          category: "Popcorn",
          desc: "Gourmet popped corn draped in rich, golden butter.", 
          image: "/assets/generated_images/butter_popcorn.png",
          color: "#FFD700",
          sellingPoints: ["Farm Fresh Butter", "Classic Taste", "Whole Grain"]
        }
      ];

      const created = [];
      for (const p of seedProducts) {
        const product = await storage.createProduct(p);
        created.push(product);
      }
      res.json({ success: true, count: created.length, products: created });
    } catch (error) {
      console.error("Seed products error:", error);
      res.status(500).json({ error: "Failed to seed products" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      console.error("Get orders error:", error);
      res.status(500).json({ error: "Failed to get orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Get order error:", error);
      res.status(500).json({ error: "Failed to get order" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const parsed = insertOrderSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid order data", details: parsed.error });
      }
      const order = await storage.createOrder(parsed.data);
      
      await sendOrderConfirmation(order.customerEmail, order);
      
      res.json(order);
    } catch (error) {
      console.error("Create order error:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Update order status error:", error);
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getCustomers();
      const safeCustomers = customers.map(({ password, ...c }) => c);
      res.json(safeCustomers);
    } catch (error) {
      console.error("Get customers error:", error);
      res.status(500).json({ error: "Failed to get customers" });
    }
  });

  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Get dashboard stats error:", error);
      res.status(500).json({ error: "Failed to get dashboard stats" });
    }
  });

  app.get("/api/stripe/config", async (req, res) => {
    try {
      const publishableKey = await getStripePublishableKey();
      res.json({ publishableKey });
    } catch (error) {
      console.error("Get Stripe config error:", error);
      res.status(500).json({ error: "Failed to get Stripe config" });
    }
  });

  app.post("/api/checkout/create-session", async (req, res) => {
    try {
      const { items, customerEmail, customerName, customerPhone, shippingAddress } = req.body;
      
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Cart items are required" });
      }

      if (!customerEmail || !customerName || !shippingAddress) {
        return res.status(400).json({ error: "Customer details and shipping address are required" });
      }

      const allProducts = await storage.getProducts();
      
      const validatedItems: { id: string; name: string; price: number; quantity: number; image: string }[] = [];
      for (const item of items) {
        const product = allProducts.find((p: any) => p.id === item.id);
        if (!product) {
          return res.status(400).json({ error: `Product ${item.id} not found` });
        }
        validatedItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          image: product.image,
        });
      }

      const stripe = await getUncachableStripeClient();

      const lineItems = validatedItems.map((item) => ({
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.name,
            images: item.image ? [`https://${process.env.REPLIT_DOMAINS?.split(',')[0]}${item.image}`] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }));

      const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
      
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card', 'link'],
        payment_method_options: {
          card: {
            setup_future_usage: undefined,
          },
        },
        line_items: lineItems,
        mode: 'payment',
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/cart`,
        customer_email: customerEmail,
        metadata: {
          customerName,
          customerPhone: customerPhone || '',
          shippingAddress,
          items: JSON.stringify(validatedItems.map((i) => ({ id: i.id, name: i.name, qty: i.quantity, price: i.price }))),
        },
        shipping_address_collection: {
          allowed_countries: ['IN'],
        },
      });

      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      console.error("Create checkout session error:", error);
      res.status(500).json({ error: error.message || "Failed to create checkout session" });
    }
  });

  app.get("/api/checkout/session/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const stripe = await getUncachableStripeClient();
      
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      
      if (session.payment_status === 'paid' && session.metadata) {
        const items = JSON.parse(session.metadata.items || '[]');
        const total = items.reduce((sum: number, item: any) => sum + (item.price * item.qty), 0);
        
        const order = await storage.createOrder({
          customerName: session.metadata.customerName || 'Guest',
          customerEmail: session.customer_email || '',
          customerPhone: session.metadata.customerPhone || '',
          shippingAddress: session.metadata.shippingAddress || '',
          items: items,
          totalAmount: total,
          status: 'confirmed',
        });

        await sendOrderConfirmation(order.customerEmail, order);
        
        res.json({ 
          success: true, 
          order,
          session: {
            id: session.id,
            paymentStatus: session.payment_status,
            customerEmail: session.customer_email,
          }
        });
      } else {
        res.json({ 
          success: false, 
          paymentStatus: session.payment_status,
        });
      }
    } catch (error: any) {
      console.error("Get checkout session error:", error);
      res.status(500).json({ error: error.message || "Failed to get checkout session" });
    }
  });

  return httpServer;
}
