import React, { useState, useEffect } from "react";
import { 
  Leaf, 
  LayoutDashboard, 
  Scan, 
  Map as MapIcon, 
  BrainCircuit, 
  BookOpen, 
  FileText, 
  Settings, 
  HelpCircle,
  Plus,
  Search,
  Bell,
  LogOut,
  User as UserIcon,
  Menu,
  X
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { auth, db } from "@/src/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import type { UserProfile } from "@/src/types";

interface LayoutProps {
  children: React.ReactNode;
}

import { useUser } from "../UserContext";

export default function AppLayout({ children }: LayoutProps) {
  const { userProfile: user, loading } = useUser();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const [weatherData, setWeatherData] = useState({ temp: 24, condition: "Overcast", humidity: 42 });

  useEffect(() => {
    if (user?.locationName) {
      const hash = user.locationName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
      const temp = 20 + (hash % 15);
      const conditions = ["Clear Sky", "Partly Cloudy", "High Humidity", "Showers", "Overcast"];
      setWeatherData({ 
        temp, 
        condition: conditions[hash % conditions.length],
        humidity: 30 + (hash % 60)
      });
    }
  }, [user?.locationName]);

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Plant Planner", icon: Plus, path: "/planner" },
    { name: "Scanner", icon: Scan, path: "/scanner" },
    { name: "Map", icon: MapIcon, path: "/map" },
    { name: "Recommendations", icon: BrainCircuit, path: "/recommendations" },
    { name: "Knowledge Base", icon: BookOpen, path: "/knowledge" },
    { name: "Reports", icon: FileText, path: "/reports" },
  ];

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#fff8f6]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#154212] flex items-center justify-center animate-pulse">
            <Leaf className="text-white w-8 h-8" />
          </div>
          <p className="text-[#154212] font-medium">CropGuard AI Loading...</p>
        </div>
      </div>
    );
  }

  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-bg-base text-text-main font-sans selection:bg-brand-accent selection:text-brand-primary">
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 p-6 gap-6 shrink-0 overflow-y-auto">
        <div className="flex flex-col gap-2">
          <div className="bg-bg-muted p-4 rounded-2xl mb-4">
            <div className="text-[10px] font-bold text-text-muted uppercase mb-3 tracking-widest">Live Scanner</div>
            <button 
              onClick={() => navigate("/scanner")}
              className="w-full aspect-square bg-white rounded-xl border-2 border-dashed border-border-muted flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/50 transition-colors group"
            >
              <Scan className="w-8 h-8 text-text-muted group-hover:text-brand-primary transition-colors" />
              <span className="text-[10px] font-bold text-text-dark uppercase tracking-wider">New Field Scan</span>
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all group",
                    isActive 
                      ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/10" 
                      : "text-text-dark hover:bg-bg-muted hover:text-brand-primary"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-text-muted group-hover:text-brand-primary")} />
                  <span className="text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto flex flex-col gap-1 pt-6 border-t border-border-base">
          <Link to="/support" className="flex items-center gap-3 text-text-dark px-4 py-3 hover:bg-bg-muted transition-all rounded-xl text-sm font-semibold">
            <HelpCircle className="w-5 h-5 text-text-muted" />
            Support
          </Link>
          <Link to="/settings" className="flex items-center gap-3 text-text-dark px-4 py-3 hover:bg-bg-muted transition-all rounded-xl text-sm font-semibold">
            <Settings className="w-5 h-5 text-text-muted" />
            Settings
          </Link>
          <button 
            onClick={() => signOut(auth)}
            className="flex items-center gap-3 text-red-700 px-4 py-3 hover:bg-red-50 transition-all rounded-xl text-sm font-semibold"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        <div className="bg-brand-primary text-white p-4 rounded-2xl mt-6 shadow-lg shadow-brand-primary/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">Weather Forecast</span>
            <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">{weatherData.temp}°C</span>
            <div className="text-[10px] leading-tight font-medium opacity-90">
              {weatherData.condition}<br/>Hum: {weatherData.humidity}%
            </div>
          </div>
          <div className="mt-3 text-[10px] leading-relaxed italic opacity-80 border-t border-white/10 pt-2">
            Perfect conditions for release in Sector B.
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navigation */}
        <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-border-base shrink-0 z-20">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-brand-primary"
            >
              <Menu size={24} />
            </button>
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-sm">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-primary hidden sm:block">CropGuard AI</span>
          </div>

          <div className="flex-1 max-w-md mx-8 hidden lg:block">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-brand-primary transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search resources, alerts, or fields..." 
                className="w-full pl-10 pr-4 py-2 bg-bg-base border border-border-base rounded-xl text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Organic Status</span>
              <span className="text-xs font-bold text-brand-secondary">CERTIFIED ACTIVE</span>
            </div>
            <div className="h-8 w-[1px] bg-border-base hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold">{user?.fullName}</div>
                <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">{user?.role}</div>
              </div>
              <div 
                onClick={() => navigate("/settings")}
                className="w-10 h-10 rounded-full bg-bg-muted border-2 border-white shadow-sm overflow-hidden cursor-pointer hover:border-brand-accent transition-all"
              >
                <img 
                  src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=100&h=100" 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Footer Status Bar */}
        <footer className="px-8 py-3 bg-white border-t border-border-base flex items-center justify-between shrink-0">
          <div className="flex gap-6 text-[10px] font-bold text-text-muted uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary"></div>
              Precision Sync: Active
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary"></div>
              AI Model: v3.0 Global
            </div>
          </div>
          <div className="text-[10px] font-medium italic text-text-muted hidden md:block">
            Precision agriculture for a sustainable future.
          </div>
        </footer>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-brand-primary/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative w-80 max-w-[80vw] bg-bg-base h-full flex flex-col p-8 animate-in slide-in-from-left duration-300">
            <button onClick={() => setIsSidebarOpen(false)} className="absolute top-6 right-6 text-brand-primary">
              <X size={24} />
            </button>
            
            <div className="mb-12 flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center">
                <Leaf className="text-white w-7 h-7" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-brand-primary">CropGuard AI</span>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all",
                      isActive 
                        ? "bg-brand-primary text-white shadow-lg" 
                        : "text-text-dark"
                    )}
                  >
                    <item.icon className={cn("w-6 h-6", isActive ? "text-white" : "text-text-muted")} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
