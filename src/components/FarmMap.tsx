import React, { useState, useEffect } from "react";
import { 
  Map as MapIcon, 
  Layers, 
  Compass, 
  Plus, 
  Minus, 
  Locate,
  Bug,
  Droplets,
  AlertTriangle,
  ChevronRight,
  Filter,
  Leaf,
  Scan,
  Maximize2,
  CloudRain
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { onSnapshot, doc } from "firebase/firestore";
import { db, auth } from "@/src/lib/firebase";

export default function FarmMap() {
  const [activeLayer, setActiveLayer] = useState("NDVI");
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    if (!auth.currentUser) return;
    const unsub = onSnapshot(doc(db, "users", auth.currentUser.uid), (s) => setUserProfile(s.data()));
    return () => unsub();
  }, []);

  const fields = [
    { id: "A", name: "Sector Alpha", crop: userProfile?.primaryCrop || "Corn", status: "Healthy", path: "M40,120 Q100,60 160,110 T280,100 L320,180 Q250,250 150,220 T40,180 Z", color: "fill-brand-accent/40 stroke-brand-primary", coords: { lat: 28.6139, lon: 77.2090 } },
    { id: "B", name: "Bio-Cluster B", crop: "Cover Crop", status: "Optimal", path: "M300,100 L450,80 Q480,150 420,250 L350,280 Q300,200 300,100 Z", color: "fill-emerald-200/40 stroke-emerald-600", coords: { lat: 28.6145, lon: 77.2100 } },
    { id: "C", name: "Hydration Sector", crop: "Legumes", status: "Warning", path: "M50,220 L250,250 Q280,350 200,380 L80,350 Q40,300 50,220 Z", color: "fill-amber-200/40 stroke-amber-600", coords: { lat: 28.6120, lon: 77.2080 } },
    { id: "D", name: "Expansion Zone", crop: "Unseeded", status: "Inactive", path: "M320,300 L480,280 L460,380 L350,380 Z", color: "fill-text-muted/40 stroke-text-muted", coords: { lat: 28.6150, lon: 77.2120 } },
  ];

  const [fieldWeather, setFieldWeather] = useState<any>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  useEffect(() => {
    const fetchFieldWeather = async () => {
      if (!selectedField) {
        setFieldWeather(null);
        return;
      }
      const field = fields.find(f => f.id === selectedField);
      if (!field?.coords) return;

      setLoadingWeather(true);
      try {
        const response = await fetch(`/api/weather?lat=${field.coords.lat}&lon=${field.coords.lon}`);
        if (response.ok) {
          const data = await response.json();
          setFieldWeather(data);
        }
      } catch (err) {
        console.error("Failed to fetch field weather:", err);
      } finally {
        setLoadingWeather(false);
      }
    };
    fetchFieldWeather();
  }, [selectedField]);

  return (
    <div className="flex flex-col gap-8 h-[calc(100vh-12rem)] animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tighter text-brand-primary">Spatial Intelligence Center</h2>
          <div className="flex items-center gap-4 mt-2">
            <p className="text-text-muted font-bold uppercase text-[10px] tracking-[0.3em] bg-bg-muted px-3 py-1 rounded-full border border-border-base">
              Synchronized: {new Date().toLocaleTimeString()}
            </p>
            <p className="text-text-muted font-bold uppercase text-[10px] tracking-[0.3em] flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Sentinel-2 Active
            </p>
          </div>
        </div>
        <div className="flex gap-4 w-full lg:w-auto">
           <div className="bg-white border-2 border-border-base rounded-[1.5rem] p-1.5 flex gap-1 shadow-sm w-full lg:w-auto">
              {["NDVI", "Thermal", "Moisture"].map(t => (
                <button 
                  key={t}
                  onClick={() => setActiveLayer(t)}
                  className={cn(
                    "flex-1 lg:flex-none px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    activeLayer === t ? "bg-brand-primary text-white shadow-xl shadow-brand-primary/20 scale-[1.02]" : "text-text-muted hover:bg-bg-muted hover:text-brand-primary"
                  )}
                >
                  {t}
                </button>
              ))}
           </div>
           <button className="bg-white border-2 border-border-base p-4 rounded-[1.5rem] text-brand-primary hover:bg-bg-muted shadow-sm transition-all hover:rotate-12">
             <Filter size={20} />
           </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 relative min-h-0">
        {/* Map Stage */}
        <div className="flex-1 bg-white border-2 border-border-base rounded-[3rem] relative overflow-hidden shadow-2xl group ring-8 ring-bg-muted/50">
          {/* Satellite Layer Simulation */}
          <div className={cn(
             "absolute inset-0 transition-opacity duration-1000 bg-cover bg-center",
             activeLayer === "NDVI" ? "opacity-30 mix-blend-multiply" : "opacity-10"
          )} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000')" }}></div>
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(21,66,18,0.05)_100%)]"></div>

          {/* SVG Map Layer */}
          <svg viewBox="0 0 500 450" className="absolute inset-0 w-full h-full p-12 drop-shadow-2xl">
             <defs>
               <filter id="glow">
                 <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                 <feMerge>
                   <feMergeNode in="coloredBlur"/>
                   <feMergeNode in="SourceGraphic"/>
                 </feMerge>
               </filter>
             </defs>
             <g className="cursor-pointer transition-all">
                {fields.map(f => (
                  <path 
                    key={f.id}
                    d={f.path} 
                    className={cn(
                      "transition-all duration-500 stroke-[3px] hover:opacity-100",
                      f.color,
                      selectedField === f.id ? "opacity-100 stroke-[5px] scale-[1.02]" : "opacity-50"
                    )}
                    style={{ transformOrigin: 'center', transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
                    onClick={() => setSelectedField(f.id)}
                    filter={selectedField === f.id ? "url(#glow)" : ""}
                  />
                ))}
             </g>

             {/* Dynamic Markers */}
             <g className="animate-pulse">
                <circle cx="150" cy="150" r="6" className="fill-brand-accent shadow-lg" />
                <circle cx="150" cy="150" r="12" className="stroke-brand-accent stroke-2 fill-none animate-ping" />
             </g>
          </svg>

          {/* HUD Elements */}
          <div className="absolute bottom-10 right-10 flex flex-col gap-4">
             <div className="bg-white/80 backdrop-blur-xl border-2 border-border-base rounded-2xl flex flex-col shadow-2xl overflow-hidden">
                <button className="p-4 text-brand-primary hover:bg-white border-b-2 border-border-base transition-colors shrink-0"><Plus size={24} /></button>
                <button className="p-4 text-brand-primary hover:bg-white transition-colors shrink-0"><Minus size={24} /></button>
             </div>
             <button className="p-4 bg-white/80 backdrop-blur-xl border-2 border-border-base rounded-2xl text-brand-primary hover:bg-white shadow-2xl transition-all hover:scale-110">
                <Locate size={24} />
             </button>
          </div>

          <div className="absolute top-10 left-10">
             <div className="bg-white/80 backdrop-blur-xl border-2 border-border-base rounded-[1.5rem] p-5 shadow-2xl flex items-center gap-5 transition-all hover:translate-x-2">
                <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-xl shadow-brand-primary/20 ring-4 ring-brand-primary/10">
                   <Compass size={28} className="text-brand-accent animate-spin-slow" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] leading-none mb-1">Telemetry Origin</p>
                   <p className="text-base font-bold text-brand-primary">{userProfile?.locationName || "Detecting..."}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Info Sidebar (Map Context) */}
        <div className="w-full lg:w-96 flex flex-col gap-8 shrink-0">
          {selectedField ? (
            <div className="bg-white border-2 border-border-base rounded-[3rem] p-8 shadow-2xl flex flex-col gap-8 animate-in slide-in-from-right duration-500 h-full relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-bg-muted rounded-full translate-x-16 -translate-y-16 opacity-50"></div>
              
              <div className="flex justify-between items-start relative z-10">
                 <div>
                    <h3 className="text-3xl font-black tracking-tighter text-brand-primary leading-none">
                      {fields.find(f => f.id === selectedField)?.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-3">
                       <span className="w-2 h-2 bg-brand-accent rounded-full"></span>
                       <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Bio-Dynamic Profile</p>
                    </div>
                 </div>
                 <button onClick={() => setSelectedField(null)} className="p-2 bg-bg-muted rounded-xl text-text-muted hover:text-brand-primary transition-all">
                   <Maximize2 size={24} className="rotate-45" />
                 </button>
              </div>

              <div className="space-y-4 relative z-10 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                {fieldWeather && (
                  <div className="p-6 rounded-[2rem] bg-brand-primary text-white shadow-xl shadow-brand-primary/20 animate-in slide-in-from-top-4 duration-300">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent">Localized Climate</span>
                      <CloudRain size={16} className="text-brand-accent animate-bounce" />
                    </div>
                    <div className="flex items-end gap-3">
                      <p className="text-3xl font-black leading-none">{Math.round(fieldWeather.list[0].main.temp)}°C</p>
                      <p className="text-xs font-bold opacity-80 mb-1 capitalize">{fieldWeather.list[0].weather[0].description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
                       <div className="flex items-center gap-2">
                          <Droplets size={12} className="text-brand-accent" />
                          <span className="text-[10px] font-bold">{fieldWeather.list[0].main.humidity}% Humidity</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <Compass size={12} className="text-brand-accent" />
                          <span className="text-[10px] font-bold">{fieldWeather.list[0].wind.speed}m/s Wind</span>
                       </div>
                    </div>
                  </div>
                )}

                {loadingWeather && (
                  <div className="p-8 rounded-[2rem] border-2 border-dashed border-border-base flex items-center justify-center animate-pulse">
                     <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Syncing Sector Climate...</p>
                  </div>
                )}

                {[
                  { label: "Active Cultivation", val: fields.find(f => f.id === selectedField)?.crop, icon: Leaf, color: "text-brand-primary", bg: "bg-bg-muted" },
                  { label: "Moisture Content", val: "42% Volumetric", icon: Droplets, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Pest Pressure", val: "Minimal (0.2)", icon: Bug, color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Threat Index", val: "Healthy Phase", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" }
                ].map((stat, i) => (
                  <div key={i} className={cn("p-6 rounded-[2rem] border-2 border-border-base transition-all hover:border-brand-primary hover:bg-white hover:shadow-xl hover:shadow-brand-primary/5 group", stat.bg)}>
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</span>
                       <stat.icon size={16} className={stat.color} />
                    </div>
                    <p className="text-xl font-bold text-brand-primary tracking-tight leading-none">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto relative z-10 pt-4">
                 <button className="w-full bg-brand-primary text-white py-5 rounded-[1.5rem] font-bold text-sm flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-primary/20 transition-all active:scale-95 group overflow-hidden relative">
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                    <Scan size={20} className="text-brand-accent shrink-0" />
                    GENERATE SECTOR REPORT
                    <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform shrink-0" />
                 </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-border-base rounded-[3rem] p-10 shadow-2xl flex flex-col items-center justify-center text-center gap-8 h-full relative overflow-hidden group">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(165,182,141,0.05),transparent_70%)]"></div>
               <div className="w-24 h-24 bg-bg-muted rounded-[2.5rem] flex items-center justify-center text-border-muted border-2 border-dashed border-border-base transition-all group-hover:scale-110 group-hover:rotate-6 relative z-10 shadow-inner">
                  <MapIcon size={40} />
               </div>
               <div className="relative z-10">
                 <h3 className="text-2xl font-black text-brand-primary tracking-tight">Spatial Analysis</h3>
                 <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] leading-relaxed mt-4">
                   Select individual sectors <br/> to initiate telemetry view
                 </p>
               </div>
            </div>
          )}

          <div className="bg-brand-primary rounded-[2.5rem] p-10 text-white overflow-hidden relative shadow-2xl shadow-brand-primary/20 transition-all hover:scale-[1.02] group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 rounded-full translate-x-12 -translate-y-12 animate-pulse"></div>
             <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent mb-8">Biosphere Legend</h4>
             <div className="space-y-6 relative z-10">
                {[
                  { label: "Optimal Equilibrium", color: "bg-brand-accent", shadow: "shadow-[0_0_15px_rgba(165,182,141,0.6)]" },
                  { label: "Intervention Required", color: "bg-amber-400", shadow: "shadow-[0_0_15px_rgba(251,191,36,0.4)]" },
                  { label: "Critical Bio-Stress", color: "bg-red-500", shadow: "shadow-[0_0_15px_rgba(239,68,68,0.4)]" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-5 group/item">
                    <div className={cn("w-4 h-4 rounded-full transition-transform group-hover/item:scale-125", item.color, item.shadow)}></div>
                    <span className="text-[11px] font-bold tracking-widest uppercase text-white/90">{item.label}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
