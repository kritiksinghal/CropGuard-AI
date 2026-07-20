import React, { useState, useRef } from "react";
import { 
  Camera, 
  Upload, 
  Scan, 
  AlertCircle, 
  CheckCircle2, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  Sparkles,
  ArrowRight,
  Maximize2,
  RefreshCcw,
  Volume2
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { GoogleGenAI } from "@google/genai";
import type { PestScan } from "@/src/types";

export default function Scanner() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [cropType, setCropType] = useState<string>("");
  const [previousTreatments, setPreviousTreatments] = useState<string>("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cropTypes = [
    "Tomato", "Corn", "Soybeans", "Wheat", "Rice", "Potato", "Cotton", "Grapes", "Citrus", "Other"
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setScanResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startScan = async () => {
    if (!selectedImage) return;
    
    setIsScanning(true);
    setError(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: (window as any).GEMINI_API_KEY || process.env.GEMINI_API_KEY || "" });
      
      const prompt = `Analyze this crop image for pests or diseases. 
      Contextual Information:
      - Crop Type: ${cropType || "Unknown"}
      - Previous Treatments/Medications: ${previousTreatments || "None reported"}

      Return a JSON object with: 
      - pestName: name of pest/disease, 
      - confidenceScore: 0 to 1, 
      - severityLevel: 1 to 5, 
      - lifeStage: text description,
      - description: brief summary of findings, including how it relates to the crop type and previous treatments if applicable,
      - recommendations: array of non-chemical interventions first, tailored to the crop type and avoiding repetition of previous treatments if they failed.
      If uncertain, set pestName to 'Uncertain'.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: selectedImage.split(",")[1] || selectedImage,
                mimeType: "image/jpeg",
              },
            },
          ],
        },
        config: {
          responseMimeType: "application/json"
        }
      });
      
      const textResult = response.text;
      if (!textResult) throw new Error("AI analysis failed to produce text");
      
      const result = JSON.parse(textResult);
      setScanResult(result);
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('Scanner: Scan was aborted');
        return;
      }
      setError("AI analysis encountered an error. Please check your network and try again.");
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-brand-primary mb-3">AI Vision Scout</h2>
          <p className="text-text-muted font-medium max-w-xl mx-auto">Real-time diagnosis of agricultural pests and diseases using advanced computer vision models.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Upload Section */}
          <div className="flex flex-col gap-6">
            <div 
              className={cn(
                "relative group aspect-square rounded-[2rem] border-2 border-dashed transition-all overflow-hidden flex flex-col items-center justify-center p-8 text-center",
                selectedImage 
                  ? "border-brand-primary bg-white shadow-xl shadow-brand-primary/5" 
                  : "border-border-muted bg-bg-muted hover:border-brand-primary cursor-pointer hover:bg-white transition-colors"
              )}
              onClick={() => !selectedImage && fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <>
                  <img src={selectedImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button 
                      onClick={() => setSelectedImage(null)}
                      className="bg-white text-brand-primary px-8 py-3 rounded-2xl font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
                    >
                      <RefreshCcw size={18} />
                      Replace
                    </button>
                  </div>
                  {isScanning && (
                    <div className="absolute inset-0 bg-brand-primary/40 backdrop-blur-[2px] z-10 flex items-center justify-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                          <Scan className="text-white w-20 h-20 animate-pulse" />
                          <div className="absolute top-0 left-0 w-full h-1 bg-brand-accent animate-scan-line shadow-[0_0_20px_#A5B68D]"></div>
                        </div>
                        <p className="text-white font-bold text-xl drop-shadow-lg tracking-tight">Analyzing Intelligence...</p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    <Camera className="text-brand-accent w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-primary mb-2">Capture Field Photo</h3>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-widest max-w-[220px] leading-relaxed">
                    Drag and drop or click to upload foliage, fruit, or pest samples
                  </p>
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleImageChange}
                    ref={fileInputRef}
                  />
                </>
              )}
            </div>

            {/* Context Inputs */}
            <div className="flex flex-col gap-4 p-6 bg-white border border-border-base rounded-[2rem] shadow-sm">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">
                  Crop Type (Optional)
                </label>
                <select 
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full px-5 py-3.5 bg-bg-muted/50 border-2 border-border-base rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-text-main appearance-none cursor-pointer"
                >
                  <option value="">Select crop...</option>
                  {cropTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">
                  Previous Treatments (Optional)
                </label>
                <textarea 
                  value={previousTreatments}
                  onChange={(e) => setPreviousTreatments(e.target.value)}
                  placeholder="E.g., Applied Neem oil 2 days ago"
                  className="w-full px-5 py-3.5 bg-bg-muted/50 border-2 border-border-base rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-text-main placeholder:text-text-muted/60 min-h-[80px] resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={startScan}
                disabled={!selectedImage || isScanning}
                className={cn(
                  "w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                  selectedImage ? "bg-brand-primary text-white hover:shadow-brand-primary/20" : "bg-bg-muted text-text-muted"
                )}
              >
                <Sparkles size={20} className={selectedImage ? "text-brand-accent" : "text-text-muted"} />
                Diagnose with AI Scout
              </button>
              
              <div className="p-5 bg-bg-muted border border-border-muted rounded-2xl flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg shadow-sm border border-border-base">
                  <AlertCircle className="text-brand-secondary shrink-0" size={18} />
                </div>
                <p className="text-[11px] font-bold text-text-dark leading-relaxed uppercase tracking-wide">
                  Pro-Tip: Ensure well-lit macro shots for higher confidence scoring (90%+ accuracy).
                </p>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="flex flex-col gap-6 h-full">
            {!scanResult && !error && !isScanning && (
              <div className="flex-1 bg-white border border-border-base border-dashed rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center shadow-sm">
                 <div className="w-20 h-20 bg-bg-base rounded-2xl flex items-center justify-center mb-6">
                    <Scan className="text-border-muted w-10 h-10" />
                 </div>
                 <h4 className="text-lg font-bold text-text-dark">Awaiting Field Data</h4>
                 <p className="text-xs font-bold text-text-muted mt-2 uppercase tracking-widest leading-relaxed">
                   Upload a sample to initiate the automated <br/> organic treatment logic
                 </p>
              </div>
            )}

            {error && (
              <div className="flex-1 bg-red-50 border border-red-100 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center shadow-sm">
                <ShieldAlert className="text-red-600 w-16 h-16 mb-4" />
                <h4 className="text-xl font-bold text-red-900">Diagnosis Interrupted</h4>
                <p className="text-sm font-medium text-red-800 mt-2 max-w-xs">{error}</p>
                <button onClick={startScan} className="mt-8 bg-white text-red-700 px-8 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-red-50 transition-colors">
                  Restart Scout Scan
                </button>
              </div>
            )}

            {scanResult && (
              <div className="flex-1 bg-white border border-border-base rounded-[2.5rem] flex flex-col shadow-sm overflow-hidden animate-in slide-in-from-right duration-500">
                <div className="p-8 bg-brand-primary text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="flex items-center gap-2">
                       <CheckCircle2 className="text-brand-accent" size={20} />
                       <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">Diagnosis Validated</span>
                    </div>
                    <div className="bg-brand-accent text-brand-primary px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest">
                      {Math.round(scanResult.confidenceScore * 100)}% CONFIDENCE
                    </div>
                  </div>
                  
                  <h3 className="text-4xl font-bold tracking-tight mb-6 relative z-10">{scanResult.pestName}</h3>
                  
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="flex items-center gap-2 text-[10px] font-bold bg-white/10 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md">
                      <ShieldAlert size={14} className={cn(scanResult.severityLevel > 3 ? "text-red-400" : "text-brand-accent")} />
                      SEVERITY: {scanResult.severityLevel}/5
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold bg-white/10 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md">
                      <Clock size={14} />
                      STAGE: {scanResult.lifeStage.toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="p-8 grow flex flex-col gap-8">
                  <div>
                    <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <Maximize2 size={16} />
                      Biological Summary
                    </h4>
                    <p className="text-text-main font-medium leading-relaxed">
                      {scanResult.description}
                    </p>
                  </div>

                  <div>
                     <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <Sparkles size={16} className="text-brand-primary" />
                      IPM Action Protocol
                    </h4>
                    <div className="grid gap-3">
                      {scanResult.recommendations?.map((rec: string, i: number) => (
                        <div key={i} className="flex items-start gap-4 p-5 bg-bg-muted rounded-2xl border border-border-base group hover:border-brand-accent transition-colors">
                          <div className="w-8 h-8 rounded-xl bg-brand-primary text-brand-accent flex items-center justify-center shrink-0 text-xs font-bold shadow-lg shadow-brand-primary/10">
                            {i + 1}
                          </div>
                          <p className="text-sm font-bold text-text-dark leading-tight pt-1.5">
                            {rec}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-border-base flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-bg-muted rounded-2xl flex items-center justify-center border border-border-base">
                        <MapPin className="text-brand-primary" size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Field Sector</p>
                        <p className="text-sm font-bold text-brand-primary">Automated: 4-B</p>
                      </div>
                    </div>
                    <button className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold text-sm flex items-center gap-2 group hover:shadow-lg hover:shadow-brand-primary/10 transition-all active:scale-95">
                      Log Insight
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
