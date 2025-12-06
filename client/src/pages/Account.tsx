import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { 
  Mail, 
  Lock, 
  User, 
  Phone,
  Eye, 
  EyeOff,
  ArrowLeft,
  CheckCircle,
  LogOut,
  ShoppingBag,
  Package
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useUser } from "@/lib/user-context";

type Step = "login" | "signup" | "otp" | "password";

export default function Account() {
  const { user, setUser, logout, isLoggedIn } = useUser();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<Step>("login");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen w-full bg-black flex items-center justify-center relative overflow-hidden p-4">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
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
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center font-bold text-black text-2xl mx-auto mb-4 shadow-[0_0_20px_rgba(255,87,34,0.3)]">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h1 className="text-2xl font-bold text-white mb-1">Welcome, {user.name}!</h1>
              <p className="text-white/40 text-sm">{user.email}</p>
            </div>

            <div className="space-y-3">
              <Link href="/shop">
                <button className="w-full flex items-center gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-left">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <span className="text-white font-medium">Continue Shopping</span>
                </button>
              </Link>
              
              <button 
                onClick={() => { logout(); toast.success("Logged out successfully"); }}
                className="w-full flex items-center gap-3 p-4 bg-white/5 hover:bg-red-500/20 rounded-xl transition-colors text-left"
                data-testid="button-logout"
              >
                <LogOut className="w-5 h-5 text-red-400" />
                <span className="text-white font-medium">Sign Out</span>
              </button>
            </div>
          </div>
          
          <div className="text-center mt-6 text-white/20 text-xs">
            <Link href="/" className="hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer">
              ← Back to Store
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleSendOtp = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success("OTP sent to your email!");
        setStep("otp");
      } else {
        toast.error(data.error || "Failed to send OTP");
      }
    } catch (error) {
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success("Email verified!");
        setStep("password");
      } else {
        toast.error(data.error || "Invalid OTP");
      }
    } catch (error) {
      toast.error("Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, phone })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success("Account created successfully!");
        setUser(data.user);
        setLocation("/");
      } else {
        toast.error(data.error || "Registration failed");
      }
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success("Welcome back!");
        setUser(data.user);
        setLocation("/");
      } else {
        toast.error(data.error || "Invalid credentials");
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[100px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          
          {step === "login" && (
            <>
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-black text-2xl mx-auto mb-4 shadow-[0_0_20px_rgba(255,87,34,0.3)]">M</div>
                <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
                <p className="text-white/40 text-sm">Sign in to your Maeri account</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-white/70">Email / Mobile</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      type="text"
                      placeholder="you@example.com or 9876543210" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      required 
                      data-testid="input-login-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/70">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      required 
                      data-testid="input-login-password"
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
                  data-testid="button-login"
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-white/40 text-sm">
                  Don't have an account?
                  <button 
                    onClick={() => setStep("signup")}
                    className="text-primary font-bold ml-2 hover:underline"
                    data-testid="button-go-signup"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </>
          )}

          {step === "signup" && (
            <>
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-black text-2xl mx-auto mb-4 shadow-[0_0_20px_rgba(255,87,34,0.3)]">M</div>
                <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
                <p className="text-white/40 text-sm">Join Maeri to order premium snacks</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-white/70">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      placeholder="Your name" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      required 
                      data-testid="input-signup-name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/70">Email / Mobile</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      type="text"
                      placeholder="you@example.com or 9876543210" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      required 
                      data-testid="input-signup-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/70">Phone (Optional)</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      type="tel"
                      placeholder="+91 9876543210" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      data-testid="input-signup-phone"
                    />
                  </div>
                </div>

                <Button 
                  onClick={handleSendOtp}
                  className="w-full bg-primary text-black font-bold hover:bg-primary/90 h-11 text-base shadow-[0_0_20px_rgba(255,87,34,0.2)] hover:shadow-[0_0_30px_rgba(255,87,34,0.4)] transition-all"
                  disabled={isLoading || !email || !name}
                  data-testid="button-send-otp"
                >
                  {isLoading ? "Sending OTP..." : "Send Verification Code"}
                </Button>
              </div>

              <div className="mt-8 text-center">
                <p className="text-white/40 text-sm">
                  Already have an account?
                  <button 
                    onClick={() => setStep("login")}
                    className="text-primary font-bold ml-2 hover:underline"
                    data-testid="button-go-login"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </>
          )}

          {step === "otp" && (
            <>
              <button 
                onClick={() => setStep("signup")}
                className="flex items-center gap-2 text-white/40 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Verify Email</h1>
                <p className="text-white/40 text-sm">Enter the 6-digit code sent to</p>
                <p className="text-primary font-medium">{email}</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-white/70">Verification Code</Label>
                  <Input 
                    type="text"
                    placeholder="123456" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="text-center text-2xl tracking-[0.5em] bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                    maxLength={6}
                    data-testid="input-otp"
                  />
                </div>

                <Button 
                  onClick={handleVerifyOtp}
                  className="w-full bg-primary text-black font-bold hover:bg-primary/90 h-11 text-base shadow-[0_0_20px_rgba(255,87,34,0.2)] hover:shadow-[0_0_30px_rgba(255,87,34,0.4)] transition-all"
                  disabled={isLoading || otp.length !== 6}
                  data-testid="button-verify-otp"
                >
                  {isLoading ? "Verifying..." : "Verify Code"}
                </Button>

                <button 
                  onClick={handleSendOtp}
                  className="w-full text-white/40 hover:text-white text-sm transition-colors"
                  disabled={isLoading}
                >
                  Didn't receive code? Resend
                </button>
              </div>
            </>
          )}

          {step === "password" && (
            <>
              <div className="text-center mb-8">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Email Verified!</h1>
                <p className="text-white/40 text-sm">Create a password to complete your account</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-white/70">Create Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="At least 6 characters" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-primary/50 focus:ring-primary/20" 
                      required 
                      data-testid="input-create-password"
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
                  onClick={handleRegister}
                  className="w-full bg-primary text-black font-bold hover:bg-primary/90 h-11 text-base shadow-[0_0_20px_rgba(255,87,34,0.2)] hover:shadow-[0_0_30px_rgba(255,87,34,0.4)] transition-all"
                  disabled={isLoading || password.length < 6}
                  data-testid="button-complete-signup"
                >
                  {isLoading ? "Creating Account..." : "Complete Sign Up"}
                </Button>
              </div>
            </>
          )}
        </div>
        
        <div className="text-center mt-6 text-white/20 text-xs">
          <Link href="/" className="hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer">
            ← Back to Store
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
