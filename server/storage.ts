import { eq, and, gt, lt } from "drizzle-orm";
import { db } from "./db";
import { 
  users, 
  products, 
  orders, 
  otpVerifications,
  type User, 
  type InsertUser, 
  type Product, 
  type InsertProduct,
  type Order,
  type InsertOrder,
  type OtpVerification,
  type InsertOtp
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyUser(email: string): Promise<void>;
  
  createOtp(otp: InsertOtp): Promise<OtpVerification>;
  getValidOtp(email: string, otp: string): Promise<OtpVerification | undefined>;
  markOtpVerified(id: string): Promise<void>;
  deleteExpiredOtps(): Promise<void>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByRazorpayOrderId(razorpayOrderId: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  updateOrderPayment(id: string, razorpayPaymentId: string, status: string): Promise<Order | undefined>;
  
  getCustomers(): Promise<User[]>;
  getDashboardStats(): Promise<{ revenue: number; orders: number; customers: number; products: number }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async verifyUser(email: string): Promise<void> {
    await db.update(users).set({ verified: true }).where(eq(users.email, email));
  }

  async createOtp(insertOtp: InsertOtp): Promise<OtpVerification> {
    const [otp] = await db.insert(otpVerifications).values(insertOtp).returning();
    return otp;
  }

  async getValidOtp(email: string, otp: string): Promise<OtpVerification | undefined> {
    const now = new Date();
    const [result] = await db.select().from(otpVerifications).where(
      and(
        eq(otpVerifications.email, email),
        eq(otpVerifications.otp, otp),
        eq(otpVerifications.verified, false),
        gt(otpVerifications.expiresAt, now)
      )
    );
    return result;
  }

  async markOtpVerified(id: string): Promise<void> {
    await db.update(otpVerifications).set({ verified: true }).where(eq(otpVerifications.id, id));
  }

  async deleteExpiredOtps(): Promise<void> {
    const now = new Date();
    await db.delete(otpVerifications).where(lt(otpVerifications.expiresAt, now));
  }

  async getProducts(): Promise<Product[]> {
    return db.select().from(products).where(eq(products.active, true));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async updateProduct(id: string, productData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [product] = await db.update(products).set(productData).where(eq(products.id, id)).returning();
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products).set({ active: false }).where(eq(products.id, id));
  }

  async getOrders(): Promise<Order[]> {
    return db.select().from(orders).orderBy(orders.createdAt);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const [order] = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
    return order;
  }

  async getOrderByRazorpayOrderId(razorpayOrderId: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.razorpayOrderId, razorpayOrderId));
    return order;
  }

  async updateOrderPayment(id: string, razorpayPaymentId: string, status: string): Promise<Order | undefined> {
    const [order] = await db.update(orders).set({ razorpayPaymentId, status }).where(eq(orders.id, id)).returning();
    return order;
  }

  async getCustomers(): Promise<User[]> {
    return db.select().from(users).where(eq(users.role, "customer"));
  }

  async getDashboardStats(): Promise<{ revenue: number; orders: number; customers: number; products: number }> {
    const allOrders = await db.select().from(orders);
    const allCustomers = await db.select().from(users).where(eq(users.role, "customer"));
    const allProducts = await db.select().from(products).where(eq(products.active, true));
    
    const revenue = allOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    return {
      revenue,
      orders: allOrders.length,
      customers: allCustomers.length,
      products: allProducts.length
    };
  }
}

export const storage = new DatabaseStorage();
