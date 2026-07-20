import React, { useState, useEffect, useRef } from "react";
import { 
  BrainCircuit, 
  Send, 
  Leaf, 
  Sparkles, 
  ChevronRight, 
  Settings2, 
  History,
  Bot,
  User,
  ShieldCheck,
  AlertCircle,
  CloudRain,
  Thermometer,
  Droplets,
  Wind
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import type { Message } from "@/src/types";
import { useUser } from "@/src/UserContext";

export default function Recommendations() {
  const { userProfile } = useUser();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your AI Strategic Advisor. Based on your recent agricultural profile, I'm ready to provide specialized IPM and weather-optimized advice. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [weatherData, setWeatherData] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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
        console.error("Failed to fetch weather in Recommendations:", err);
      }
    };
    fetchWeather();
  }, [userProfile]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: (window as any).GEMINI_API_KEY || process.env.GEMINI_API_KEY || "" });
      
      const currentWeather = weatherData?.list?.[0];
      const weatherContext = currentWeather ? 
        `Current Weather: ${currentWeather.weather[0].description}, Temp: ${currentWeather.main.temp}°C, Humidity: ${currentWeather.main.humidity}%, Wind: ${currentWeather.wind.speed}m/s. ` : 
        "Weather data currently unavailable. ";

      const farmContext = `
        Location: ${userProfile?.locationName || "Unknown"}
        Crop: ${userProfile?.primaryCrop || "Unknown"}
        Farming Method: ${userProfile?.organicStatus || "Conventional"}
        Area: ${userProfile?.farmArea || "Unknown"}
      `;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are CropGuard Assistant, an expert in IPM (Integrated Pest Management) and sustainable agriculture.
            Always prioritize non-chemical interventions (Biological, Cultural, Physical).
            Use the following context to provide highly precise, localized advice:
            ${weatherContext}
            ${farmContext}
            
            When recommending sprays or treatments, consider:
            - Rainfall probability: If rain is expected within 24h, advise against certain sprays.
            - Humidity: High humidity increases fungal risk.
            - Temperature: High temps might cause evaporative loss or phytotoxicity for some oils/soaps.
            - Wind: High wind prevents spray application due to drift.`
        },
        contents: [...messages, userMsg].map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        }))
      });

      if (!response.text) throw new Error("Chat failed");
      setMessages(prev => [...prev, { role: "assistant", content: response.text || "" }]);
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('Recommendations: Chat was aborted');
        return;
      }
      setMessages(prev => [...prev, { role: "assistant", content: "I'm sorry, I'm having trouble connecting to the field logic center. Let me try re-routing..." }]);
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-14rem)] flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500">
      {/* Sidebar: Briefing & Goals */}
      <div className="w-full lg:w-80 flex flex-col gap-6">
        <div className="bg-brand-primary rounded-[2rem] p-8 text-white shadow-xl shadow-brand-primary/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
          <h3 className="text-xl font-bold tracking-tight mb-8 flex items-center gap-3">
            <ShieldCheck className="text-brand-accent" size={28} />
            Field Intelligence
          </h3>
          
          <div className="flex flex-col gap-6 relative z-10">
            {weatherData?.list?.[0] ? (
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Live Climate</p>
                  <span className="text-[8px] bg-white/10 px-2 py-0.5 rounded-full">{userProfile?.locationName}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Thermometer size={24} className="text-brand-accent" />
                    <div className="text-3xl font-bold">{Math.round(weatherData.list[0].main.temp)}°</div>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-xs font-bold capitalize">{weatherData.list[0].weather[0].description}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                       <div className="flex items-center gap-1 text-[9px] font-bold text-brand-accent">
                          <Droplets size={10} /> {weatherData.list[0].main.humidity}%
                       </div>
                       <div className="flex items-center gap-1 text-[9px] font-bold text-brand-accent">
                          <Wind size={10} /> {weatherData.list[0].wind.speed}m/s
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/10 p-4 rounded-xl animate-pulse flex flex-col gap-2">
                <div className="h-2 w-12 bg-white/20 rounded-full"></div>
                <div className="h-8 w-24 bg-white/20 rounded-full"></div>
              </div>
            )}
            
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-2">Active Protocol</p>
              <p className="text-sm font-bold leading-tight">{userProfile?.primaryCrop} Strategy 1.4</p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider">Growth Efficiency</span>
                <span className="text-xs font-bold text-brand-accent tracking-widest">92%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-brand-accent rounded-full w-[92%] shadow-[0_0_10px_rgba(165,182,141,0.4)]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-border-base rounded-[2rem] p-8 flex flex-col gap-6 shadow-sm">
           <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] flex items-center gap-2">
              <History size={16} className="text-brand-primary" />
              Strategic Logs
           </h3>
           <div className="grid gap-4">
             {[
               { title: "Neem Application", date: "Oct 24", result: "Effective" },
               { title: "Localized Pruning", date: "Oct 21", result: "In-Progress" },
               { title: "Irrigation Adj.", date: "Oct 20", result: "Completed" },
             ].map((dec, i) => (
               <div key={i} className="flex flex-col gap-1 group cursor-pointer border-b border-border-muted pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-bold text-text-dark group-hover:text-brand-primary transition-colors">{dec.title}</p>
                    <span className={cn(
                      "text-[8px] font-bold uppercase px-2 py-1 rounded-lg tracking-widest leading-none",
                      dec.result === "Effective" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-bg-muted text-text-muted border border-border-muted"
                    )}>{dec.result}</span>
                  </div>
                  <p className="text-[10px] text-text-muted font-bold tracking-wider">{dec.date}</p>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col bg-white border border-border-base rounded-[2.5rem] shadow-sm overflow-hidden min-h-[500px]">
        {/* Chat Header */}
        <div className="px-8 py-6 border-b border-border-base flex justify-between items-center bg-bg-muted">
          <div className="flex items-center gap-4">
             <div className="w-14 h-14 rounded-2xl bg-brand-primary flex items-center justify-center border-4 border-white shadow-xl shadow-brand-primary/10">
                <Bot className="text-brand-accent w-7 h-7" />
             </div>
             <div>
                <h3 className="text-lg font-bold text-brand-primary tracking-tight">Agricultural Genius AI</h3>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse shadow-[0_0_8px_#A5B68D]"></div>
                   <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Contextual Analysis Active</span>
                </div>
             </div>
          </div>
          <button className="p-3 text-text-muted hover:bg-white rounded-xl transition-all border border-transparent hover:border-border-base group">
            <Settings2 size={20} className="group-hover:rotate-45 transition-transform" />
          </button>
        </div>

        {/* Messages Box */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-10 flex flex-col gap-10 scroll-smooth"
        >
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={cn(
                "flex gap-6 max-w-[90%] animate-in fade-in slide-in-from-bottom-4",
                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg transition-transform hover:scale-110",
                msg.role === "user" ? "bg-brand-primary text-brand-accent" : "bg-white border border-border-base text-brand-primary"
              )}>
                {msg.role === "user" ? <User size={24} /> : <Sparkles size={24} />}
              </div>
              <div className={cn(
                "px-8 py-6 rounded-[2rem] text-[15px] font-medium leading-relaxed shadow-sm relative",
                msg.role === "user" 
                  ? "bg-brand-primary text-white rounded-tr-none shadow-brand-primary/5" 
                  : "bg-bg-muted text-text-main border border-border-base rounded-tl-none"
              )}>
                <div className="markdown-body">
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex gap-6 max-w-[90%]">
               <div className="w-12 h-12 rounded-2xl bg-white border border-border-base text-brand-primary flex items-center justify-center shrink-0 animate-pulse">
                  <Sparkles size={24} />
               </div>
               <div className="px-8 py-6 rounded-[2rem] bg-bg-muted border border-border-base rounded-tl-none flex gap-1.5 items-center">
                  <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce [animation-delay:-0.3s]"></div>
               </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-8 bg-bg-muted border-t border-border-base">
          <div className="max-w-4xl mx-auto flex items-end gap-5">
             <div className="flex-1 relative group">
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                  placeholder="Ask for customized organic IPM advice..." 
                  className="w-full px-8 py-5 bg-white border border-border-base rounded-[1.5rem] text-sm font-bold text-text-main focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all resize-none shadow-sm min-h-[64px] max-h-40 placeholder:text-text-muted"
                  rows={1}
                />
             </div>
             <button 
               onClick={handleSend}
               disabled={!input.trim() || isTyping}
               className="bg-brand-primary text-white p-5 rounded-2xl font-bold flex items-center justify-center transition-all hover:shadow-xl hover:shadow-brand-primary/20 disabled:opacity-50 disabled:scale-100 active:scale-90 group"
             >
                <Send size={24} className="text-brand-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </button>
          </div>
          <div className="max-w-4xl mx-auto mt-6 flex items-center gap-8 justify-center">
             <button className="flex items-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest hover:text-brand-primary transition-colors group">
                <AlertCircle size={14} className="group-hover:scale-110 transition-transform" />
                Pest Forensics
             </button>
             <button className="flex items-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest hover:text-brand-primary transition-colors group">
                <Leaf size={14} className="group-hover:scale-110 transition-transform" />
                Bio-Database
             </button>
             <button className="flex items-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest hover:text-brand-primary transition-colors group">
                <BrainCircuit size={14} className="group-hover:scale-110 transition-transform" />
                Sync Telemetry
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
