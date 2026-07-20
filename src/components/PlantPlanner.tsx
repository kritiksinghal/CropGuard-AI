import React, { useState, useEffect, useRef } from "react";
import { 
  Plus, 
  Sprout, 
  Calendar, 
  Tag, 
  MapPin, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  ChevronRight, 
  Loader2,
  Trash2,
  MessageSquare
} from "lucide-react";
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  orderBy
} from "firebase/firestore";
import { db, auth, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { GoogleGenAI } from "@google/genai";
import { cn } from "@/src/lib/utils";
import ReactMarkdown from "react-markdown";

interface Plant {
  id: string;
  name: string;
  age: string;
  variety: string;
  location: string;
  personalizedPlan: string;
  followUpChat: {
    role: "user" | "model";
    content: string;
    timestamp: any;
  }[];
  createdAt: any;
}

export default function PlantPlanner() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendingFollowUp, setSendingFollowUp] = useState(false);
  const [followUpText, setFollowUpText] = useState("");
  
  // New Plant Form State
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newVariety, setNewVariety] = useState("");
  const [newLocation, setNewLocation] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "plants"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const plantList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Plant[];
      setPlants(plantList);
      
      // Update selected plant if it exists in the list
      if (selectedPlant) {
        const updated = plantList.find(p => p.id === selectedPlant.id);
        if (updated) setSelectedPlant(updated);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "plants");
    });

    return () => unsubscribe();
  }, [selectedPlant?.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedPlant?.followUpChat]);

  const generatePlan = async () => {
    if (!newName.trim()) return;
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: (window as any).GEMINI_API_KEY || process.env.GEMINI_API_KEY || "" });
      
      const prompt = `Create a personalized organic care plan for this plant:
      - Name/Species: ${newName}
      - Variety: ${newVariety || "Unknown"}
      - Age: ${newAge || "Unknown"}
      - Location/Conditions: ${newLocation || "Unknown"}

      The plan should include:
      1. Ideal environment (sunlight, water frequency)
      2. Nutrient requirements (organic fertilizers)
      3. Potential pest/disease risks for this age/species
      4. A week-by-week overview of tasks for the next month.
      
      Format with clear headings using Markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      const planText = response.text || "Failed to generate plan.";

      const newPlantData = {
        userId: auth.currentUser?.uid,
        name: newName,
        age: newAge,
        variety: newVariety,
        location: newLocation,
        personalizedPlan: planText,
        followUpChat: [
           { role: "model", content: "Hi! I've generated a care plan for your " + newName + ". How else can I help your plant thrive?", timestamp: new Date().toISOString() }
        ],
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, "plants"), newPlantData);
      
      setIsAdding(false);
      setNewName("");
      setNewAge("");
      setNewVariety("");
      setNewLocation("");
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('PlantPlanner: Generation was aborted');
        return;
      }
      handleFirestoreError(error, OperationType.CREATE, "plants");
    } finally {
      setLoading(false);
    }
  };

  const sendFollowUp = async () => {
    if (!followUpText.trim() || !selectedPlant) return;
    setSendingFollowUp(true);

    const userMsg = {
      role: "user" as const,
      content: followUpText,
      timestamp: new Date().toISOString()
    };

    const updatedChat = [...(selectedPlant.followUpChat || []), userMsg];
    setFollowUpText("");

    try {
      const ai = new GoogleGenAI({ apiKey: (window as any).GEMINI_API_KEY || process.env.GEMINI_API_KEY || "" });
      
      const sysPrompt = `You are a specialized Agricultural AI Scout. You are helping a user with their plant: ${selectedPlant.name} (${selectedPlant.variety}). 
      Age: ${selectedPlant.age}. Location: ${selectedPlant.location}.
      Original Plan: ${selectedPlant.personalizedPlan}
      
      Respond concisely and emphasize organic/biological methods.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: "user", parts: [{ text: sysPrompt }] },
          { role: "model", parts: [{ text: "Understood. I am ready to advise on this plant." }] },
          ...updatedChat.map(m => ({
            role: m.role,
            parts: [{ text: m.content }]
          }))
        ]
      });

      const aiMsg = {
        role: "model" as const,
        content: response.text || "I'm sorry, I couldn't process that request.",
        timestamp: new Date().toISOString()
      };

      await updateDoc(doc(db, "plants", selectedPlant.id), {
        followUpChat: [...updatedChat, aiMsg]
      });
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('PlantPlanner: Follow-up was aborted');
        return;
      }
      handleFirestoreError(error, OperationType.UPDATE, `plants/${selectedPlant.id}`);
    } finally {
      setSendingFollowUp(false);
    }
  };

  const deletePlant = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this plant and its history?")) {
      try {
        await deleteDoc(doc(db, "plants", id));
        if (selectedPlant?.id === id) setSelectedPlant(null);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `plants/${id}`);
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[calc(100vh-12rem)]">
      <div className="flex justify-between items-center bg-white p-6 rounded-[2.5rem] shadow-sm border border-border-base">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-brand-primary">Plant Intelligence Planner</h2>
          <p className="text-text-muted font-medium mt-1">Configure personalized growth protocols for individual biological assets.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:shadow-xl hover:shadow-brand-primary/20 transition-all active:scale-95"
        >
          <Plus size={20} className="text-brand-accent" />
          Register New Plant
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
        {/* Plant List (Left Sidebar on Desktop) */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2">
          <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-2 px-2">Your Biological Registry</h3>
          {plants.length === 0 && !isAdding && (
            <div className="p-8 text-center bg-white rounded-3xl border border-dashed border-border-base">
               <Sprout className="text-border-muted w-12 h-12 mx-auto mb-4" />
               <p className="text-sm font-bold text-text-muted uppercase tracking-widest leading-loose">No plants registered in this sector.</p>
            </div>
          )}
          {plants.map((plant) => (
            <div 
              key={plant.id}
              onClick={() => setSelectedPlant(plant)}
              className={cn(
                "group p-6 rounded-[2rem] border-2 transition-all cursor-pointer relative overflow-hidden",
                selectedPlant?.id === plant.id 
                  ? "bg-white border-brand-primary shadow-xl shadow-brand-primary/5" 
                  : "bg-white border-transparent hover:border-brand-accent shadow-sm"
              )}
            >
              <div className="flex justify-between items-start mb-4">
                 <div className="w-12 h-12 rounded-2xl bg-bg-muted flex items-center justify-center text-brand-primary">
                    <Sprout size={24} className="group-hover:scale-110 transition-transform" />
                 </div>
                 <button 
                  onClick={(e) => deletePlant(plant.id, e)}
                  className="p-2 text-text-muted hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                 >
                   <Trash2 size={16} />
                 </button>
              </div>
              <h4 className="text-xl font-bold text-text-dark mb-1 leading-tight">{plant.name}</h4>
              <div className="flex flex-wrap gap-2 mt-3">
                 <span className="text-[10px] font-bold bg-bg-base px-3 py-1 rounded-lg text-text-muted uppercase tracking-wider">{plant.variety || "Unknown Variety"}</span>
                 <span className="text-[10px] font-bold bg-emerald-50 px-3 py-1 rounded-lg text-emerald-700 uppercase tracking-wider">{plant.age || "Unknown Age"}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action/Chat Area (Right) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {isAdding ? (
            <div className="bg-white rounded-[2.5rem] border border-border-base p-10 shadow-sm animate-in zoom-in-95 duration-300 h-full flex flex-col">
               <div className="flex justify-between items-center mb-10">
                 <h3 className="text-3xl font-bold tracking-tight text-brand-primary">Environmental Configuration</h3>
                 <button onClick={() => setIsAdding(false)} className="text-text-muted hover:text-text-dark font-bold">Cancel</button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 grow">
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Plant Name (Required)</label>
                       <div className="relative group">
                          <Tag className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary" size={20} />
                          <input 
                            type="text" 
                            placeholder="e.g. Heirloom Tomato A1"
                            className="w-full pl-14 pr-6 py-4.5 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                          />
                       </div>
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Plant Age</label>
                       <div className="relative group">
                          <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary" size={20} />
                          <input 
                            type="text" 
                            placeholder="e.g. 4 weeks seedling"
                            className="w-full pl-14 pr-6 py-4.5 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold"
                            value={newAge}
                            onChange={(e) => setNewAge(e.target.value)}
                          />
                       </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Variety/Sub-species</label>
                       <div className="relative group">
                          <Sprout className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary" size={20} />
                          <input 
                            type="text" 
                            placeholder="e.g. San Marzano"
                            className="w-full pl-14 pr-6 py-4.5 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold"
                            value={newVariety}
                            onChange={(e) => setNewVariety(e.target.value)}
                          />
                       </div>
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Location Details</label>
                       <div className="relative group">
                          <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary" size={20} />
                          <input 
                            type="text" 
                            placeholder="e.g. Greenhouse Beta, South Wall"
                            className="w-full pl-14 pr-6 py-4.5 bg-bg-muted/50 border-2 border-border-base rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold"
                            value={newLocation}
                            onChange={(e) => setNewLocation(e.target.value)}
                          />
                       </div>
                    </div>
                  </div>
               </div>

               <div className="mt-auto pt-10 border-t border-border-base flex flex-col gap-6">
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-4">
                     <div className="bg-white p-2 rounded-xl shadow-sm border border-emerald-100">
                        <Sparkles className="text-emerald-600" size={20} />
                     </div>
                     <div>
                        <p className="text-[11px] font-bold text-emerald-800 uppercase tracking-widest mb-1">AI Synthesis</p>
                        <p className="text-xs font-semibold text-emerald-700 leading-relaxed">Gemini Vision Core will generate a precise protocol based on environmental variance and crop specific biological needs.</p>
                     </div>
                  </div>

                  <button 
                    onClick={generatePlan}
                    disabled={loading || !newName.trim()}
                    className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-primary/20 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Synthesizing Plan...
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} className="text-brand-accent" />
                        Initialize Growth Protocol
                      </>
                    )}
                  </button>
               </div>
            </div>
          ) : selectedPlant ? (
            <div className="flex flex-col gap-6 h-full max-h-[calc(100vh-14rem)]">
              {/* Chat Interface */}
              <div className="flex-1 bg-white rounded-[2.5rem] border border-border-base shadow-sm overflow-hidden flex flex-col">
                <div className="p-8 border-b border-border-base bg-bg-muted flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-primary flex items-center justify-center border-4 border-white shadow-xl shadow-brand-primary/10">
                      <Bot className="text-brand-accent w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-brand-primary tracking-tight">{selectedPlant.name} Assistant</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Contextual Advisor Active</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedPlant(null)}
                    className="text-text-muted hover:text-text-dark font-bold text-sm"
                  >
                    View All
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-10 flex flex-col gap-10 scroll-smooth">
                  {/* The Plan is the first item */}
                  <div className="flex gap-6 max-w-[90%] animate-in fade-in slide-in-from-bottom-6">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-border-base text-brand-primary flex items-center justify-center shrink-0 shadow-lg">
                      <Sparkles size={24} />
                    </div>
                    <div className="px-8 py-6 rounded-[2rem] bg-emerald-50/50 text-text-main border border-emerald-100 rounded-tl-none">
                      <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-4">Initial Personalized Protocol</h4>
                      <div className="markdown-body prose prose-sm max-w-none">
                        <ReactMarkdown>{selectedPlant.personalizedPlan}</ReactMarkdown>
                      </div>
                    </div>
                  </div>

                  {selectedPlant.followUpChat?.map((msg, i) => (
                    <div 
                      key={i}
                      className={cn(
                        "flex gap-6 max-w-[90%] animate-in fade-in slide-in-from-bottom-4",
                        msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg",
                        msg.role === "user" ? "bg-brand-primary text-brand-accent" : "bg-white border border-border-base text-brand-primary"
                      )}>
                        {msg.role === "user" ? <User size={24} /> : <Bot size={24} />}
                      </div>
                      <div className={cn(
                        "px-8 py-6 rounded-[2rem] text-[15px] font-medium leading-relaxed shadow-sm",
                        msg.role === "user" 
                          ? "bg-brand-primary text-white rounded-tr-none" 
                          : "bg-bg-muted text-text-main border border-border-base rounded-tl-none"
                      )}>
                        <div className="markdown-body">
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                        {msg.timestamp && (
                           <p className={cn(
                             "text-[9px] mt-4 opacity-50 uppercase tracking-widest",
                             msg.role === "user" ? "text-right" : "text-left"
                           )}>
                             {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                           </p>
                        )}
                      </div>
                    </div>
                  ))}
                  {sendingFollowUp && (
                     <div className="flex gap-6 max-w-[90%]">
                       <div className="w-12 h-12 rounded-2xl bg-white border border-border-base text-brand-primary flex items-center justify-center shrink-0 animate-pulse">
                          <Bot size={24} />
                       </div>
                       <div className="px-8 py-6 rounded-[2rem] bg-bg-muted border border-border-base rounded-tl-none flex gap-1.5 items-center">
                          <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                          <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                       </div>
                     </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-8 bg-bg-muted border-t border-border-base">
                  <div className="max-w-4xl mx-auto flex items-end gap-5">
                    <div className="flex-1 relative group">
                      <textarea 
                        value={followUpText}
                        onChange={(e) => setFollowUpText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            sendFollowUp();
                          }
                        }}
                        placeholder="Ask for follow-up advice on this plant..." 
                        className="w-full px-8 py-5 bg-white border border-border-base rounded-[1.5rem] text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all resize-none shadow-sm min-h-[64px] max-h-40 placeholder:text-text-muted"
                        rows={1}
                      />
                    </div>
                    <button 
                      onClick={sendFollowUp}
                      disabled={!followUpText.trim() || sendingFollowUp}
                      className="bg-brand-primary text-white p-5 rounded-2xl transition-all hover:shadow-xl active:scale-90 group disabled:opacity-50"
                    >
                      <Send size={24} className="text-brand-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-border-base border-dashed rounded-[2.5rem] flex flex-col items-center justify-center p-20 text-center grow h-full">
               <div className="w-24 h-24 bg-bg-base rounded-[2.5rem] flex items-center justify-center mb-8 border-2 border-border-muted border-dashed">
                  <MessageSquare className="text-border-muted w-10 h-10" />
               </div>
               <h4 className="text-2xl font-bold text-text-dark tracking-tight">Telemetry Selection Required</h4>
               <p className="text-sm font-bold text-text-muted mt-3 uppercase tracking-widest max-w-sm leading-relaxed">
                 Select a biological asset from the registry <br/> to initiate personalized care chat
               </p>
               <button 
                  onClick={() => setIsAdding(true)}
                  className="mt-10 bg-bg-muted text-brand-primary px-10 py-4 rounded-2xl font-bold text-sm border border-border-base hover:bg-white hover:border-brand-accent transition-all flex items-center gap-3"
               >
                 <Plus size={18} />
                 Register New Asset
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
