import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateOtp, sendOtpEmail, sendOrderConfirmation } from "./email";
import { insertUserSchema, insertProductSchema, insertOrderSchema } from "@shared/schema";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getPayUConfig, generatePayUHash, verifyPayUResponse } from "./payuClient";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { getRazorpayConfig, createRazorpayOrder, verifyRazorpaySignature } from "./razorpayClient";
import express from "express";
import path from "path";

const ADMIN_EMAIL = "admin@maeri.in";
const ADMIN_PASSWORD = "AMP@2025AMP";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Serve attached_assets as /assets for product images
  const assetsPath = path.resolve(process.cwd(), "attached_assets");
  app.use("/assets", express.static(assetsPath));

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

  app.post("/api/checkout/cod", async (req, res) => {
    try {
      const { items, customerEmail, customerName, customerPhone, shippingAddress } = req.body;
      
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Cart items are required" });
      }

      if (!customerEmail || !customerName || !customerPhone || !shippingAddress) {
        return res.status(400).json({ error: "All customer details are required" });
      }

      const allProducts = await storage.getProducts();
      
      const validatedItems: { id: string; name: string; price: number; qty: number }[] = [];
      for (const item of items) {
        const product = allProducts.find((p: any) => p.id === item.id);
        if (!product) {
          return res.status(400).json({ error: `Product ${item.id} not found` });
        }
        validatedItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: item.quantity,
        });
      }

      const total = validatedItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

      const order = await storage.createOrder({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        items: validatedItems,
        totalAmount: total,
        status: 'confirmed',
      });

      await sendOrderConfirmation(order.customerEmail, order);

      res.json({ 
        success: true,
        orderId: order.id,
        total: order.totalAmount,
      });
    } catch (error: any) {
      console.error("COD checkout error:", error);
      res.status(500).json({ error: error.message || "Failed to place order" });
    }
  });

  app.get("/api/payu/config", async (req, res) => {
    try {
      const config = getPayUConfig();
      res.json({ 
        merchantKey: config.merchantKey,
        baseUrl: config.baseUrl,
        isProduction: config.isProduction,
      });
    } catch (error) {
      console.error("Get PayU config error:", error);
      res.status(500).json({ error: "PayU not configured. Please add PAYU_MERCHANT_KEY and PAYU_MERCHANT_SALT." });
    }
  });

  app.post("/api/checkout/create-payu-order", async (req, res) => {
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

      const total = validatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const txnid = `TXN${Date.now()}`;

      const order = await storage.createOrder({
        customerName,
        customerEmail,
        customerPhone: customerPhone || '',
        shippingAddress,
        items: validatedItems.map((i) => ({ id: i.id, name: i.name, qty: i.quantity, price: i.price })),
        totalAmount: total,
        status: 'pending',
        razorpayOrderId: txnid,
      });

      const config = getPayUConfig();
      const productinfo = `Order ${order.id}`;
      
      const hash = generatePayUHash({
        txnid,
        amount: total.toFixed(2),
        productinfo,
        firstname: customerName.split(' ')[0],
        email: customerEmail,
        udf1: order.id,
      });

      const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;

      res.json({ 
        txnid,
        amount: total.toFixed(2),
        productinfo,
        firstname: customerName.split(' ')[0],
        email: customerEmail,
        phone: customerPhone || '',
        surl: `${baseUrl}/api/payu/success`,
        furl: `${baseUrl}/api/payu/failure`,
        hash,
        key: config.merchantKey,
        payuUrl: config.baseUrl,
        orderId: order.id,
        udf1: order.id,
      });
    } catch (error: any) {
      console.error("Create PayU order error:", error);
      res.status(500).json({ error: error.message || "Failed to create order" });
    }
  });

  app.post("/api/payu/success", async (req, res) => {
    try {
      const { txnid, amount, productinfo, firstname, email, status, hash, udf1, additionalCharges } = req.body;
      
      const isValid = verifyPayUResponse({
        txnid,
        amount,
        productinfo,
        firstname,
        email,
        status,
        hash,
        udf1,
        additionalCharges,
      });

      if (!isValid) {
        console.error("Invalid PayU hash");
        return res.redirect(`/checkout/failure?reason=invalid_signature`);
      }

      if (status === 'success') {
        const orderId = udf1;
        const order = await storage.getOrder(orderId);
        
        if (order && order.status !== 'confirmed') {
          await storage.updateOrderPayment(orderId, txnid, 'confirmed');
          await sendOrderConfirmation(order.customerEmail, order);
        }
        
        return res.redirect(`/checkout/success?order_id=${orderId}`);
      } else {
        return res.redirect(`/checkout/failure?reason=payment_failed`);
      }
    } catch (error: any) {
      console.error("PayU success callback error:", error);
      res.redirect(`/checkout/failure?reason=error`);
    }
  });

  app.post("/api/payu/failure", async (req, res) => {
    try {
      const { udf1, error_Message } = req.body;
      console.log("PayU payment failed:", error_Message);
      res.redirect(`/checkout/failure?reason=${encodeURIComponent(error_Message || 'payment_failed')}`);
    } catch (error: any) {
      console.error("PayU failure callback error:", error);
      res.redirect(`/checkout/failure?reason=error`);
    }
  });

  // Object Storage Routes
  const objectStorage = new ObjectStorageService();

  // Get presigned upload URL
  app.post("/api/objects/upload", async (req, res) => {
    try {
      const uploadURL = await objectStorage.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error: any) {
      console.error("Get upload URL error:", error);
      res.status(500).json({ error: error.message || "Failed to get upload URL" });
    }
  });

  // Serve uploaded objects
  app.get("/objects/*", async (req, res) => {
    try {
      const objectPath = req.path;
      const file = await objectStorage.getObjectEntityFile(objectPath);
      await objectStorage.downloadObject(file, res);
    } catch (error) {
      if (error instanceof ObjectNotFoundError) {
        return res.status(404).json({ error: "Object not found" });
      }
      console.error("Get object error:", error);
      res.status(500).json({ error: "Failed to get object" });
    }
  });

  // Normalize uploaded object path for storage
  app.post("/api/objects/normalize", async (req, res) => {
    try {
      const { path } = req.body;
      const normalizedPath = objectStorage.normalizeObjectEntityPath(path);
      res.json({ path: normalizedPath });
    } catch (error: any) {
      console.error("Normalize path error:", error);
      res.status(500).json({ error: error.message || "Failed to normalize path" });
    }
  });

  // Razorpay Routes
  app.get("/api/razorpay/config", async (req, res) => {
    try {
      const config = getRazorpayConfig();
      res.json({ 
        keyId: config.keyId,
        isConfigured: config.isConfigured,
      });
    } catch (error: any) {
      res.json({ 
        isConfigured: false,
        error: "Razorpay not configured. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
      });
    }
  });

  app.post("/api/checkout/create-razorpay-order", async (req, res) => {
    try {
      const { items, customerEmail, customerName, customerPhone, shippingAddress } = req.body;
      
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Cart items are required" });
      }

      if (!customerEmail || !customerName || !shippingAddress) {
        return res.status(400).json({ error: "Customer details and shipping address are required" });
      }

      const allProducts = await storage.getProducts();
      
      const validatedItems: { id: string; name: string; price: number; qty: number }[] = [];
      for (const item of items) {
        const product = allProducts.find((p: any) => p.id === item.id);
        if (!product) {
          return res.status(400).json({ error: `Product ${item.id} not found` });
        }
        validatedItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: item.quantity,
        });
      }

      const total = validatedItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

      const order = await storage.createOrder({
        customerName,
        customerEmail,
        customerPhone: customerPhone || '',
        shippingAddress,
        items: validatedItems,
        totalAmount: total,
        status: 'pending',
      });

      const razorpayOrder = await createRazorpayOrder(total, "INR", order.id);

      await storage.updateOrderPayment(order.id, razorpayOrder.id, 'pending');

      const config = getRazorpayConfig();

      res.json({ 
        orderId: order.id,
        razorpayOrderId: razorpayOrder.id,
        amount: total * 100,
        currency: "INR",
        keyId: config.keyId,
        customerName,
        customerEmail,
        customerPhone: customerPhone || '',
      });
    } catch (error: any) {
      console.error("Create Razorpay order error:", error);
      res.status(500).json({ error: error.message || "Failed to create order" });
    }
  });

  app.post("/api/razorpay/verify", async (req, res) => {
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
        return res.status(400).json({ error: "Missing payment verification data" });
      }

      const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);

      if (!isValid) {
        return res.status(400).json({ error: "Invalid payment signature" });
      }

      const order = await storage.getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }

      await storage.updateOrderPayment(orderId, razorpay_payment_id, 'confirmed');
      
      await sendOrderConfirmation(order.customerEmail, order);

      res.json({ 
        success: true,
        orderId,
        message: "Payment verified successfully",
      });
    } catch (error: any) {
      console.error("Razorpay verify error:", error);
      res.status(500).json({ error: error.message || "Failed to verify payment" });
    }
  });

  return httpServer;
}
