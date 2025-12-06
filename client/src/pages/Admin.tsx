import { useState } from "react";
import { Link } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  Plus, 
  MoreHorizontal,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  Lock,
  User,
  Mail,
  Phone,
  Eye,
  EyeOff,
  Trash2,
  Edit2,
  X,
  Save
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products as initialProducts, Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

// Mock initial stats set to zero as requested
const initialStats = {
  revenue: 0,
  orders: 0,
  activeProducts: initialProducts.length,
  growth: 0
};

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [stats, setStats] = useState(initialStats);

  if (!isAuthenticated) {
    return <LoginView onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col bg-[#050505]">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-black text-xl">M</div>
          <span className="font-bold text-xl tracking-tight">Maeri Dashboard</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          <SidebarItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")}
          />
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Products" 
            active={activeTab === "products"} 
            onClick={() => setActiveTab("products")}
          />
          <SidebarItem 
            icon={<ShoppingBag size={20} />} 
            label="Orders" 
            active={activeTab === "orders"} 
            onClick={() => setActiveTab("orders")}
          />
          <SidebarItem 
            icon={<Users size={20} />} 
            label="Customers" 
            active={activeTab === "customers"} 
            onClick={() => setActiveTab("customers")}
          />
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <SidebarItem icon={<Settings size={20} />} label="Account" />
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-3 px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-colors w-full cursor-pointer text-left"
          >
              <LogOut size={20} />
              <span>Exit</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]">
          <div className="flex items-center gap-4 w-96">
            <Search className="text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="bg-transparent border-none outline-none text-white placeholder:text-white/40 w-full"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell className="text-white/70 hover:text-white cursor-pointer transition-colors" size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-600 border border-white/20" />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === "dashboard" && <DashboardView stats={stats} />}
          {activeTab === "products" && <ProductsView products={products} setProducts={setProducts} />}
          {activeTab === "orders" && <OrdersView />}
        </div>
      </main>
    </div>
  );
}

function LoginView({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      
      if (isLogin) {
        // Hardcoded admin credentials check
        if (email === "admin@maeri.in" && password === "AMP@2025AMP") {
          onLogin();
          toast.success("Welcome back, Admin!");
        } else {
          // Allow generic user login too, but maybe different toast
          if (email && password.length >= 6) {
            onLogin();
            toast.success("Welcome back!");
          } else {
            toast.error("Invalid credentials");
          }
        }
      } else {
        // Mock signup
        onLogin();
        toast.success("Account created successfully!");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center relative overflow-hidden p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[100px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-black text-2xl mx-auto mb-4 shadow-[0_0_20px_rgba(255,87,34,0.3)]">M</div>
            <h1 className="text-2xl font-bold text-white mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-white/40 text-sm">
              {isLogin ? "Enter your details to access your account" : "Join the Maeri community today"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <Label className="text-white/70">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                  <Input placeholder="John Doe" className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" required />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-white/70">Email or Mobile</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                <Input 
                  placeholder="admin@maeri.in" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-white/70">Password</Label>
                {isLogin && (
                  <button type="button" className="text-xs text-primary hover:text-primary/80 transition-colors">
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                  required 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary text-black font-bold hover:bg-primary/90 h-11 text-base shadow-[0_0_20px_rgba(255,87,34,0.2)] hover:shadow-[0_0_30px_rgba(255,87,34,0.4)] transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                isLogin ? "Sign In" : "Create Account"
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/40 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-bold ml-2 hover:underline"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
        
        <div className="text-center mt-6 text-white/20 text-xs">
          <Link href="/">
            <a className="hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer">
              ← Back to Store
            </a>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function SidebarItem({ icon, label, active = false, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full ${
        active 
          ? "bg-primary text-black font-bold shadow-[0_0_20px_rgba(255,87,34,0.3)]" 
          : "text-white/60 hover:text-white hover:bg-white/5"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function DashboardView({ stats }: { stats: typeof initialStats }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-white/50">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
           <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">Export Report</button>
           <button className="px-4 py-2 bg-primary text-black rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">+ Add Product</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${stats.revenue}`} change={`${stats.growth}%`} icon={<DollarSign size={24} className="text-green-400" />} />
        <StatCard title="Total Orders" value={stats.orders} change="0%" icon={<ShoppingBag size={24} className="text-blue-400" />} />
        <StatCard title="Active Products" value={stats.activeProducts} change="0%" icon={<Package size={24} className="text-purple-400" />} />
        <StatCard title="Growth" value={`${stats.growth}%`} change="0%" icon={<TrendingUp size={24} className="text-primary" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-[#111] border border-white/5 rounded-3xl p-6">
          <h3 className="text-lg font-bold mb-6">Revenue Analytics</h3>
          <div className="h-[300px] w-full flex items-center justify-center bg-white/5 rounded-xl">
            <p className="text-white/40">No data available yet</p>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="bg-[#111] border border-white/5 rounded-3xl p-6">
           <h3 className="text-lg font-bold mb-6">Recent Orders</h3>
           <div className="space-y-4 flex flex-col items-center justify-center h-[300px] text-white/30">
             <ShoppingBag size={32} className="mb-2 opacity-50" />
             <p>No recent orders</p>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon }: any) {
  return (
    <div className="bg-[#111] border border-white/5 p-6 rounded-3xl hover:border-primary/30 transition-colors group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
          {icon}
        </div>
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${String(change).includes('+') ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/50'}`}>
          {change} <ArrowUpRight size={12} />
        </span>
      </div>
      <h3 className="text-white/50 text-sm font-medium mb-1">{title}</h3>
      <p className="text-3xl font-black text-white">{value}</p>
    </div>
  );
}

function ProductsView({ products, setProducts }: { products: Product[], setProducts: any }) {
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [isAdding, setIsAdding] = useState(false);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
      toast.success("Product deleted");
    }
  };

  const handleEdit = (product: Product) => {
    setIsEditing(product.id);
    setEditForm(product);
  };

  const handleSave = () => {
    if (isEditing && editForm) {
      setProducts(products.map(p => p.id === isEditing ? { ...p, ...editForm } : p));
      setIsEditing(null);
      setEditForm({});
      toast.success("Product updated");
    }
  };

  const handleAdd = () => {
    const newProduct: Product = {
      id: `p-new-${Date.now()}`,
      name: "New Product",
      price: 0,
      category: "Makhana",
      desc: "Description here",
      image: "",
      color: "#ffffff"
    };
    setProducts([newProduct, ...products]);
    handleEdit(newProduct);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Products</h1>
        <button 
          onClick={handleAdd}
          className="px-4 py-2 bg-primary text-black rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-white/60">
            <tr>
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4">
                  {isEditing === product.id ? (
                    <div className="space-y-2">
                      <Input 
                        value={editForm.name} 
                        onChange={e => setEditForm({...editForm, name: e.target.value})}
                        className="bg-black border-white/20 h-8"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/10 rounded-lg p-1">
                        <img src={product.image} alt="" className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold">{product.name}</span>
                    </div>
                  )}
                </td>
                <td className="p-4 font-mono text-white/80">
                  {isEditing === product.id ? (
                    <Input 
                      type="number"
                      value={editForm.price} 
                      onChange={e => setEditForm({...editForm, price: Number(e.target.value)})}
                      className="bg-black border-white/20 w-24 h-8"
                    />
                  ) : (
                    `₹${product.price}`
                  )}
                </td>
                <td className="p-4">
                   {isEditing === product.id ? (
                    <Input 
                      value={editForm.category} 
                      onChange={e => setEditForm({...editForm, category: e.target.value as any})}
                      className="bg-black border-white/20 w-32 h-8"
                    />
                  ) : (
                    <span className="px-2 py-1 rounded bg-white/10 text-xs border border-white/10">
                      {product.category}
                    </span>
                  )}
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs border border-green-500/20">
                    In Stock
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {isEditing === product.id ? (
                      <>
                        <button onClick={handleSave} className="p-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg transition-colors">
                          <Save size={16} />
                        </button>
                        <button onClick={() => setIsEditing(null)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                          <X size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => handleEdit(product)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                          <Edit2 size={16} className="text-white/60" />
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="p-2 hover:bg-red-500/20 text-white/60 hover:text-red-500 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersView() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
        <ShoppingBag size={40} className="text-white/20" />
      </div>
      <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
      <p className="text-white/50 max-w-md">When you get your first order, it will show up here. Start marketing your store to get sales!</p>
    </div>
  );
}