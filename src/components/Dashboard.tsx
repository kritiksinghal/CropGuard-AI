import React, { useState, useEffect } from "react";
import { 
  CloudSun, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  AlertCircle, 
  Sprout, 
  Scan,
  TrendingUp,
  MapPin,
  Clock,
  Plus,
  Droplets,
  Wind,
  Thermometer,
  CloudRain
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { cn } from "@/src/lib/utils";
import { useUser } from "@/src/UserContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { userProfile } = useUser();
  const navigate = useNavigate();

  const [viewType, setViewType] = useState<"monthly" | "seasonal">("monthly");

  const yieldData = [
    { month: "Jan", yield: 8.2, health: 85, season: "Winter" },
    { month: "Feb", yield: 7.8, health: 82, season: "Winter" },
    { month: "Mar", yield: 10.5, health: 88, season: "Spring" },
    { month: "Apr", yield: 11.2, health: 91, season: "Spring" },
    { month: "May", yield: 12.4, health: 94, season: "Spring" },
    { month: "Jun", yield: 13.1, health: 92, season: "Summer" },
    { month: "Jul", yield: 14.5, health: 95, season: "Summer" },
    { month: "Aug", yield: 15.2, health: 96, season: "Summer" },
    { month: "Sep", yield: 14.8, health: 93, season: "Autumn" },
    { month: "Oct", yield: 13.5, health: 90, season: "Autumn" },
    { month: "Nov", yield: 11.8, health: 87, season: "Autumn" },
    { month: "Dec", yield: 10.2, health: 84, season: "Winter" },
  ];

  const seasonalData = [
    { season: "Spring", yield: 11.4, health: 91 },
    { season: "Summer", yield: 14.3, health: 94 },
    { season: "Autumn", yield: 13.4, health: 90 },
    { season: "Winter", yield: 8.7, health: 83 },
  ];

  const chartData = viewType === "monthly" ? yieldData : seasonalData;

  const [weatherData, setWeatherData] = useState<any>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!userProfile?.locationName) return;
      try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(userProfile.locationName)}`);
        if (response.ok) {
          const data = await response.json();
          setWeatherData(data);
        }
      } catch (err) {
        console.error("Failed to fetch weather in Dashboard:", err);
      }
    };
    fetchWeather();
  }, [userProfile]);

  return (
    <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-5xl font-black text-brand-primary tracking-tighter">
            {userProfile?.farmName || "Operational Center"}
          </h2>
          <p className="text-text-muted font-bold text-lg flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-brand-accent rounded-full animate-pulse shadow-[0_0_10px_#A5B68D]"></span>
            Precision monitoring: {userProfile?.locationName || "Local Sector"}
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-white border border-border-base px-6 py-4 rounded-3xl flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-bg-muted rounded-2xl flex items-center justify-center text-brand-primary border border-border-base">
              {weatherData?.list?.[0]?.weather[0]?.main === "Rain" ? <CloudRain size={24} /> : <CloudSun size={24} />}
            </div>
            <div>
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] leading-none mb-1">Local Forensics</p>
              {weatherData?.list?.[0] ? (
                <div className="flex items-center gap-3">
                  <p className="text-lg font-bold text-brand-primary">{Math.round(weatherData.list[0].main.temp)}°C</p>
                  <div className="h-4 w-px bg-border-base"></div>
                  <div className="flex flex-col">
                    <p className="text-[9px] font-bold text-text-main leading-tight capitalize">{weatherData.list[0].weather[0].description}</p>
                    <div className="flex items-center gap-2">
                       <span className="flex items-center gap-0.5 text-[8px] font-bold text-brand-primary">
                          <Droplets size={8} /> {weatherData.list[0].main.humidity}%
                       </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-6 w-24 bg-bg-muted animate-pulse rounded-lg"></div>
              )}
            </div>
          </div>
          <button 
            onClick={() => navigate("/planner")}
            className="bg-brand-accent text-brand-primary px-6 py-4 rounded-3xl font-bold flex items-center gap-2 border border-brand-primary/10 hover:bg-white hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Crop
          </button>
          <button 
            onClick={() => navigate("/scanner")}
            className="bg-brand-primary text-white px-8 py-5 rounded-[1.5rem] font-bold flex items-center gap-3 shadow-xl shadow-brand-primary/20 hover:-translate-y-1 transition-all active:scale-95 group"
          >
            <Scan size={20} className="text-brand-accent group-hover:rotate-12 transition-transform" />
            Initialize Field Scan
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Biosphere Health", value: "88%", delta: "+2.4%", icon: ShieldCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Soil Saturation", value: "42%", delta: "-1.2%", icon: Zap, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Active Threats", value: "02", delta: "Reduced", icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Operation Area", value: userProfile?.farmArea || "0.0", delta: "Mapped", icon: TrendingUp, color: "text-brand-primary", bg: "bg-bg-muted" },
        ].map((kpi, i) => (
          <div key={i} className="bg-white border border-border-base p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-brand-primary/5 transition-all group cursor-default">
            <div className="flex justify-between items-start mb-8">
              <div className={cn("w-16 h-16 rounded-[1.25rem] flex items-center justify-center transition-transform group-hover:scale-110", kpi.bg, kpi.color)}>
                <kpi.icon size={32} />
              </div>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-xl uppercase tracking-widest leading-none border border-emerald-100">{kpi.delta}</span>
            </div>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.3em] mb-2">{kpi.label}</p>
            <h3 className="text-4xl font-bold text-brand-primary tracking-tighter">{kpi.value}</h3>
          </div>
        ))}
      </div>

      {/* Analytical Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white border border-border-base p-10 rounded-[3rem] shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-bg-muted opacity-20 rounded-full translate-x-32 -translate-y-32"></div>
          <div className="flex justify-between items-center mb-12 relative z-10">
            <div>
              <h3 className="text-3xl font-bold text-brand-primary tracking-tight">Yield Intelligence Analytics</h3>
              <p className="text-sm font-semibold text-text-muted mt-1 uppercase tracking-widest flex items-center gap-2">
                <Clock size={14} />
                Seasonal Projection Interface
              </p>
            </div>
            <div className="flex items-center gap-2 bg-bg-muted p-2 rounded-2xl border border-border-base">
              <button 
                onClick={() => setViewType("monthly")}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-xs font-bold transition-all",
                  viewType === "monthly" ? "bg-white shadow-md text-brand-primary" : "text-text-muted hover:text-brand-primary"
                )}
              >
                Monthly
              </button>
              <button 
                onClick={() => setViewType("seasonal")}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-xs font-bold transition-all",
                  viewType === "seasonal" ? "bg-white shadow-md text-brand-primary" : "text-text-muted hover:text-brand-primary"
                )}
              >
                Seasonal
              </button>
            </div>
          </div>
          <div className="h-[400px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#154212" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#154212" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A5B68D" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#A5B68D" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey={viewType === "monthly" ? "month" : "season"} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#72796e', fontSize: 10, fontWeight: 700 }} 
                  dy={20}
                  interval={0}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#72796e', fontSize: 11, fontWeight: 700 }} 
                />
                <Tooltip 
                  cursor={{ stroke: '#154212', strokeWidth: 1, strokeDasharray: '4 4' }}
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: '1px solid #c2c9bb', 
                    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)',
                    padding: '24px'
                  }}
                  itemStyle={{ fontWeight: 800, color: '#154212' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="yield" 
                  stroke="#154212" 
                  strokeWidth={5}
                  fillOpacity={1} 
                  fill="url(#colorYield)" 
                  animationDuration={1500}
                />
                <Area 
                  type="monotone" 
                  dataKey="health" 
                  stroke="#A5B68D" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fillOpacity={1} 
                  fill="url(#colorHealth)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Info */}
        <div className="space-y-8">
           <div className="bg-brand-primary rounded-[3rem] p-10 text-white shadow-xl shadow-brand-primary/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(165,182,141,0.2),transparent_70%)]"></div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-accent mb-8">Bio-Asset Overview</h4>
              <div className="space-y-8 relative z-10">
                 <div>
                    <p className="text-5xl font-bold tracking-tighter mb-2">{userProfile?.primaryCrop || "N/A"}</p>
                    <p className="text-xs font-bold text-white/50 uppercase tracking-widest flex items-center gap-2">
                       <MapPin size={12} className="text-brand-accent" />
                       Main Cultivation
                    </p>
                 </div>
                 <div className="pt-8 border-t border-white/10">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-xs font-bold uppercase tracking-widest text-white/60">Harvest Readiness</span>
                       <span className="text-xs font-black text-brand-accent">72%</span>
                    </div>
                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-accent rounded-full w-[72%] shadow-[0_0_15px_rgba(165,182,141,0.5)] transition-all duration-1000"></div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white border border-border-base rounded-[2.5rem] p-8 shadow-sm">
              <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-6">Strategic Alerts</h4>
              <div className="space-y-4">
                 {[
                    { msg: "Irrigation scheduled in 4h", time: "Auto-Pilot", type: "system" },
                    { msg: "Nitrogen deficiency in Sector B", time: "2h ago", type: "alert" }
                 ].map((alert, i) => (
                    <div key={i} className={cn("p-4 rounded-2xl border flex items-start gap-4 transition-all hover:scale-[1.02]", alert.type === "alert" ? "bg-amber-50 border-amber-100" : "bg-bg-muted border-border-base")}>
                       <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm", alert.type === "alert" ? "bg-white text-amber-600" : "bg-white text-brand-primary")}>
                          {alert.type === "alert" ? <AlertCircle size={20} /> : <Zap size={20} />}
                       </div>
                       <div>
                          <p className="text-sm font-bold text-text-dark leading-tight">{alert.msg}</p>
                          <p className="text-[10px] font-medium text-text-muted mt-1 uppercase tracking-wider">{alert.time}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
