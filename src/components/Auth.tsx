import React, { useState } from "react";
import { 
  Leaf, 
  Mail, 
  Lock, 
  ArrowRight, 
  Github, 
  Chrome,
  AlertCircle
} from "lucide-react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider 
} from "firebase/auth";
import { auth, db, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user profile exists
      const path = `users/${user.uid}`;
      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (!userDoc.exists()) {
          await setDoc(doc(db, "users", user.uid), {
            userId: user.uid,
            email: user.email,
            fullName: user.displayName || "Farmer",
            role: "Farmer",
            createdAt: new Date().toISOString(),
          });
        }
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, path);
      }
      navigate("/");
    } catch (err: any) {
      if (err.code === 'auth/api-key-not-valid' || err.message.includes('api-key-not-valid')) {
        setError("Firebase setup is incomplete. Please click 'Accept' in the Firebase Setup window to provision your project.");
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError("Authentication was cancelled. Please try again and complete the sign-in.");
      } else if (err.code === 'auth/cancelled-popup-request') {
        setError("Multiple authentication requests detected. Please try again.");
      } else if (err.code === 'auth/operation-not-allowed') {
        setError("Email/Password registration is currently disabled in the system console. Please use 'Sign in with Google' or contact the administrator.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (!fullName.trim()) {
          setError("Please enter your full name.");
          setLoading(false);
          return;
        }
        const result = await createUserWithEmailAndPassword(auth, email, password);
        const user = result.user;
        const path = `users/${user.uid}`;
        try {
          await setDoc(doc(db, "users", user.uid), {
            userId: user.uid,
            email: user.email,
            fullName: fullName.trim(),
            role: "Farmer",
            onboarded: false,
            createdAt: new Date().toISOString(),
          });
        } catch (e) {
          handleFirestoreError(e, OperationType.WRITE, path);
        }
      }
      navigate("/");
    } catch (err: any) {
      console.error("Auth Error:", err.code, err.message);
      if (err.code === 'auth/api-key-not-valid' || err.message.includes('api-key-not-valid')) {
        setError("Firebase configuration is invalid. Please check your setup.");
      } else if (err.code === 'auth/operation-not-allowed') {
        setError("Email/Password service is currently disabled. Please enable it in your Firebase Console under Authentication > Sign-in method.");
      } else if (err.code === 'auth/email-already-in-use') {
        setError("This email is already registered. Please sign in instead.");
      } else if (err.code === 'auth/weak-password') {
        setError("Password is too weak. Please use at least 6 characters.");
      } else if (err.code === 'auth/invalid-email') {
        setError("Invalid email address format.");
      } else if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError("Invalid email or password.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-bg-base font-sans">
      {/* Left Decoration (Desktop) */}
      <div className="hidden lg:flex flex-col justify-between p-20 bg-brand-primary text-white relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,#A5B68D_0%,transparent_70%)]"></div>
          <div className="grid grid-cols-6 gap-6 rotate-12 -translate-y-24">
            {Array.from({ length: 48 }).map((_, i) => (
              <Leaf key={i} className="text-white" size={48} />
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-20 group cursor-default">
            <div className="w-14 h-14 bg-brand-accent rounded-2xl flex items-center justify-center shadow-xl shadow-brand-primary/20 group-hover:scale-110 transition-transform">
              <Leaf className="text-brand-primary w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">CropGuard AI</h1>
          </div>
          
          <div className="max-w-md">
            <h2 className="text-7xl font-bold mb-10 tracking-tight leading-[1.05]">Biological Shield for Your Field.</h2>
            <p className="text-xl text-brand-accent font-medium leading-relaxed opacity-90">Join 50,000+ growers using real-time AI computer vision to protect biology and optimize yields.</p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-16">
          <div className="group">
            <p className="text-5xl font-bold tracking-tight text-brand-accent transition-all group-hover:scale-105">98.2%</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mt-2">Detection Precision</p>
          </div>
          <div className="group">
            <p className="text-5xl font-bold tracking-tight text-brand-accent transition-all group-hover:scale-105">40%</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mt-2">Resource Efficiency</p>
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex flex-col items-center justify-center p-8 lg:p-24 bg-white relative">
        <div className="lg:hidden absolute top-12 left-12 flex items-center gap-3 text-brand-primary">
          <Leaf className="w-8 h-8" />
          <h1 className="text-2xl font-black tracking-tighter">CropGuard</h1>
        </div>

        <div className="w-full max-w-[420px] flex flex-col gap-10">
          <div className="text-center lg:text-left">
            <h3 className="text-4xl font-bold text-text-dark tracking-tight mb-3">{isLogin ? "Welcome Back" : "Join the Network"}</h3>
            <p className="text-text-muted font-medium text-lg leading-relaxed">
              {isLogin ? "Access your intelligence dashboard." : "Initialize your precision agriculture portal."}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full border-2 border-border-base py-4 rounded-[1.25rem] font-bold flex items-center justify-center gap-4 hover:bg-bg-muted transition-all active:scale-[0.98] disabled:opacity-50 group"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Continue with Google
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-[2px] bg-border-base"></div>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.3em]">or use email</span>
            <div className="flex-1 h-[2px] bg-border-base"></div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 p-5 rounded-2xl flex items-start gap-3 shadow-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={18} />
              <p className="text-xs font-bold text-red-800 leading-relaxed uppercase tracking-wide">{error}</p>
            </div>
          )}

          <form onSubmit={handleAuth} className="flex flex-col gap-6">
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Full Name</label>
                <div className="relative group">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="E.g., John Sterling" 
                    className="w-full pl-14 pr-6 py-4 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-text-main placeholder:text-text-muted/60"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@farm.network" 
                  className="w-full pl-14 pr-6 py-4 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-text-main placeholder:text-text-muted/60"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Password</label>
                {isLogin && <button type="button" className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] hover:underline">Forgot?</button>}
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••" 
                  className="w-full pl-14 pr-6 py-4 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-text-main placeholder:text-text-muted/60"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-brand-primary text-white py-5 rounded-[1.25rem] font-bold flex items-center justify-center gap-3 mt-4 hover:shadow-2xl hover:shadow-brand-primary/20 hover:-translate-y-1 transition-all active:translate-y-0 active:shadow-none disabled:opacity-50 shadow-xl shadow-brand-primary/10 group"
            >
              <span className="text-sm uppercase tracking-widest">{isLogin ? "Sign In" : "Create Account"}</span>
              {!loading && <ArrowRight size={20} className="text-brand-accent transition-all group-hover:translate-x-2" />}
            </button>
          </form>

          <p className="text-center text-sm font-bold text-text-muted tracking-wide">
            {isLogin ? "New to the network?" : "Already direct a field?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-brand-primary font-black border-b-2 border-brand-primary hover:border-transparent transition-all"
            >
              {isLogin ? "Establish Profile" : "Sign In Here"}
            </button>
          </p>

          <div className="mt-10 pt-10 border-t border-border-base text-center">
            <p className="text-[9px] font-bold text-text-muted uppercase tracking-[0.4em] mb-6">Autonomous Global Security</p>
            <div className="flex justify-center gap-10">
               <div className="flex items-center gap-3 opacity-30 group cursor-default">
                  <Chrome size={18} className="group-hover:text-brand-primary transition-colors" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Verified</span>
               </div>
               <div className="flex items-center gap-3 opacity-30 group cursor-default">
                  <Github size={18} className="group-hover:text-brand-primary transition-colors" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">OpenData</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Icon for UI
function UserIcon({ className, size }: { className?: string, size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
