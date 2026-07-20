import React, { useState, useEffect } from "react";
import { 
  Sprout, 
  MapPin, 
  Maximize2, 
  Home, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Loader2,
  User,
  Check,
  ChevronDown,
  LayoutDashboard,
  Camera,
  Info,
  Globe,
  Leaf
} from "lucide-react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db, auth, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { useUser } from "@/src/UserContext";
import { AnimatePresence, motion } from "motion/react";

const SUGGESTED_PLACES = [
  "Delhi, India", "Mumbai, India", "Bangalore, India", "Chennai, India", "Kolkata, India", "Hyderabad, India", "Pune, India", "Ahmedabad, India", "Jaipur, India", "Surat, India", "Lucknow, India", "Kanpur, India", "Nagpur, India", "Indore, India", "Thane, India", "Bhopal, India", "Visakhapatnam, India", "Pimpri-Chinchwad, India", "Patna, India", "Vadodara, India", "Ghaziabad, India", "Ludhiana, India", "Coimbatore, India", "Agra, India", "Madurai, India", "Nashik, India", "Vijayawada, India", "Faridabad, India", "Meerut, India", "Rajkot, India", "Kalyan-Dombivli, India", "Vasai-Virar, India", "Varanasi, India", "Srinagar, India", "Aurangabad, India", "Dhanbad, India", "Amritsar, India", "Navi Mumbai, India", "Allahabad, India", "Ranchi, India", "Howrah, India", "Jabalpur, India", "Gwalior, India", "Vijayawada, India", "Jodhpur, India", "Trichy, India", "Raipur, India", "Kota, India", "Guwahati, India", "Chandigarh, India", "Mysore, India", "Ambala, India", "Gurgaon, India", "Noida, India", "Faridabad, India",
  "New York, USA", "Los Angeles, USA", "Chicago, USA", "Houston, USA", "Phoenix, USA", "Philadelphia, USA", "San Antonio, USA", "San Diego, USA", "Dallas, USA", "San Jose, USA", "Austin, USA", "Jacksonville, USA", "Fort Worth, USA", "Columbus, USA", "Charlotte, USA", "San Francisco, USA", "Indianapolis, USA", "Seattle, USA", "Denver, USA", "Washington, USA", "Boston, USA", "El Paso, USA", "Nashville, USA", "Detroit, USA", "Oklahoma City, USA", "Portland, USA", "Las Vegas, USA", "Memphis, USA", "Louisville, USA", "Baltimore, USA", "Milwaukee, USA", "Albuquerque, USA", "Tucson, USA", "Fresno, USA", "Sacramento, USA", "Mesa, USA", "Kansas City, USA", "Atlanta, USA", "Long Beach, USA", "Colorado Springs, USA", "Raleigh, USA", "Miami, USA", "Virginia Beach, USA", "Omaha, USA", "Oakland, USA", "Minneapolis, USA", "Tulsa, USA", "Arlington, USA", "New Orleans, USA",
  "London, UK", "Birmingham, UK", "Manchester, UK", "Glasgow, UK", "Newcastle, UK", "Sheffield, UK", "Liverpool, UK", "Leeds, UK", "Bristol, UK", "Edinburgh, UK", "Leicester, UK", "Coventry, UK", "Belfast, UK", "Cardiff, UK", "Nottingham, UK", "Paris, France", "Marseille, France", "Lyon, France", "Toulouse, France", "Nice, France", "Nantes, France", "Strasbourg, France", "Montpellier, France", "Bordeaux, France", "Lille, France",
  "Berlin, Germany", "Hamburg, Germany", "Munich, Germany", "Cologne, Germany", "Frankfurt, Germany", "Stuttgart, Germany", "Dusseldorf, Germany", "Dortmund, Germany", "Essen, Germany", "Leipzig, Germany", "Bremen, Germany", "Dresden, Germany", "Hanover, Germany", "Nuremberg, Germany", "Tokyo, Japan", "Yokohama, Japan", "Osaka, Japan", "Nagoya, Japan", "Sapporo, Japan", "Fukuoka, Japan", "Kobe, Japan", "Kyoto, Japan", "Saitama, Japan", "Hiroshima, Japan",
  "Sydney, Australia", "Melbourne, Australia", "Brisbane, Australia", "Perth, Australia", "Adelaide, Australia", "Canberra, Australia", "Hobart, Australia", "Darwin, Australia", "Gold Coast, Australia", "Newcastle, Australia", "Wollongong, Australia", "Toronto, Canada", "Montreal, Canada", "Vancouver, Canada", "Calgary, Canada", "Edmonton, Canada", "Ottawa, Canada", "Winnipeg, Canada", "Quebec City, Canada", "Hamilton, Canada", "Kitchener, Canada",
  "Beijing, China", "Shanghai, China", "Guangzhou, China", "Shenzhen, China", "Chengdu, China", "Wuhan, China", "Tianjin, China", "Hangzhou, China", "Chongqing, China", "Nanjing, China", "Xi'an, China", "Seoul, South Korea", "Busan, South Korea", "Incheon, South Korea", "Daegu, South Korea", "Daejeon, South Korea", "Gwangju, South Korea", "Suwon, South Korea", "Ulsan, South Korea",
  "Moscow, Russia", "Saint Petersburg, Russia", "Novosibirsk, Russia", "Yekaterinburg, Russia", "Nizhny Novgorod, Russia", "Kazan, Russia", "Chelyabinsk, Russia", "Omsk, Russia", "Samara, Russia", "Rostov-on-Don, Russia", "Ufa, Russia", "Volgograd, Russia", "Perm, Russia", "Krasnoyarsk, Russia", "Voronezh, Russia",
  "Sao Paulo, Brazil", "Rio de Janeiro, Brazil", "Brasilia, Brazil", "Salvador, Brazil", "Fortaleza, Brazil", "Belo Horizonte, Brazil", "Manaus, Brazil", "Curitiba, Brazil", "Recife, Brazil", "Porto Alegre, Brazil", "Belem, Brazil",
  "Mexico City, Mexico", "Ecatepec, Mexico", "Guadalajara, Mexico", "Puebla, Mexico", "Juarez, Mexico", "Tijuana, Mexico", "Leon, Mexico", "Zapopan, Mexico", "Monterrey, Mexico", "Nezahualcoyotl, Mexico", "Cairo, Egypt", "Alexandria, Egypt", "Giza, Egypt", "Shubra El Kheima, Egypt", "Port Said, Egypt", "Suez, Egypt", "Istanbul, Turkey", "Ankara, Turkey", "Izmir, Turkey", "Bursa, Turkey", "Adana, Turkey", "Gaziantep, Turkey", "Konya, Turkey", "Antalya, Turkey", "Kayseri, Turkey",
  "Johannesburg, South Africa", "Cape Town, South Africa", "Ethekwini, South Africa", "Ekurhuleni, South Africa", "Tshwane, South Africa", "Nelson Mandela Bay, South Africa", "Buffalo City, South Africa", "Mangaung, South Africa", "Dubai, UAE", "Abu Dhabi, UAE", "Sharjah, UAE", "Al Ain, UAE", "Ajman, UAE", "Riyadh, Saudi Arabia", "Jeddah, Saudi Arabia", "Mecca, Saudi Arabia", "Medina, Saudi Arabia", "Dammam, Saudi Arabia",
  "Bangkok, Thailand", "Nonthaburi, Thailand", "Nakhon Ratchasima, Thailand", "Chiang Mai, Thailand", "Hat Yai, Thailand", "Udon Thani, Thailand", "Pak Kret, Thailand", "Khon Kaen, Thailand", "Singapore", "Hong Kong", "Jakarta, Indonesia", "Surabaya, Indonesia", "Bandung, Indonesia", "Medan, Indonesia", "Bekasi, Indonesia", "Tangerang, Indonesia", "Depok, Indonesia", "Semarang, Indonesia", "Palembang, Indonesia", "South Tangerang, Indonesia",
  "Manila, Philippines", "Quezon City, Philippines", "Davao City, Philippines", "Cebu City, Philippines", "Zamboanga City, Philippines", "Antipolo, Philippines", "Pasig, Philippines", "Cagayan de Oro, Philippines", "Taguig, Philippines", "Valenzuela, Philippines", "Ho Chi Minh City, Vietnam", "Hanoi, Vietnam", "Da Nang, Vietnam", "Hai Phong, Vietnam", "Can Tho, Vietnam", "Bien Hoa, Vietnam", "Nha Trang, Vietnam", "Buon Ma Thuot, Vietnam", "Hue, Vietnam",
  "Kuala Lumpur, Malaysia", "Klang, Malaysia", "Kampung Baru Subang, Malaysia", "Johor Bahru, Malaysia", "Subang Jaya, Malaysia", "Petaling Jaya, Malaysia", "Ipoh, Malaysia", "Shah Alam, Malaysia", "Kuching, Malaysia", "Kota Kinabalu, Malaysia",
  "Salinas Valley, CA", "Napa Valley, CA", "Willamette Valley, OR", "Central Valley, CA", "Imperial Valley, CA", "Yakima Valley, WA", "San Joaquin Valley, CA", "Hudson Valley, NY", "Shenandoah Valley, VA", "Sonoma Valley, CA",
  "Punjab, India", "Haryana, India", "Iowa, USA", "Nebraska, USA", "Kansas, USA", "Matto Grosso, Brazil", "Buenos Aires Province, Argentina", "Saskatchewan, Canada", "Alentejo, Portugal", "Andalusia, Spain", "Champagne, France", "Tuscany, Italy", "Waikato, New Zealand", "Sichuan, China", "Hokkaido, Japan", "Gauteng, South Africa", "Western Cape, South Africa", "Free State, South Africa", "Limpopo, South Africa", "Mpumalanga, South Africa",
  "Nairobi, Kenya", "Lagos, Nigeria", "Accra, Ghana", "Addis Ababa, Ethiopia", "Dar es Salaam, Tanzania", "Kampala, Uganda", "Lusaka, Zambia", "Harare, Zimbabwe", "Lilongwe, Malawi", "Maputo, Mozambique",
  "Kyiv, Ukraine", "Warsaw, Poland", "Prague, Czech Republic", "Budapest, Hungary", "Bucharest, Romania", "Sofia, Bulgaria", "Athens, Greece", "Lisbon, Portugal", "Stockholm, Sweden", "Oslo, Norway",
  "Casablanca, Morocco", "Algiers, Algeria", "Tunis, Tunisia", "Tripoli, Libya", "Khartoum, Sudan", "Dakar, Senegal", "Abidjan, Ivory Coast", "Kinshasa, DR Congo", "Luanda, Angola", "Antananarivo, Madagascar",
  "Lima, Peru", "Bogota, Colombia", "Santiago, Chile", "Caracas, Venezuela", "Quito, Ecuador", "Asuncion, Paraguay", "Montevideo, Uruguay", "La Paz, Bolivia", "Georgetown, Guyana", "Paramaribo, Suriname",
  "Amman, Jordan", "Beirut, Lebanon", "Damascus, Syria", "Baghdad, Iraq", "Tehran, Iran", "Kabul, Afghanistan", "Islamabad, Pakistan", "Karachi, Pakistan", "Lahore, Pakistan", "Tashkent, Uzbekistan"
].sort((a, b) => a.localeCompare(b));

export default function Onboarding() {
  const { userProfile } = useUser();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    farmName: "",
    primaryCrop: "",
    farmArea: "",
    locationName: "",
    organicStatus: "Conventional",
    preferredLanguage: "English"
  });
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setFormData(prev => ({
        ...prev,
        fullName: prev.fullName || userProfile.fullName || ""
      }));
    }
  }, [userProfile]);

  const crops = ["Tomato", "Corn", "Wheat", "Rice", "Cotton", "Grapes", "Citrus", "Soybeans", "Other"];
  const languages = ["English", "Hindi", "Spanish", "French", "Portuguese", "Punjabi", "Bengali"];

  const handleNext = () => setCurrentStep(prev => prev + 1);
  const handleBack = () => setCurrentStep(prev => prev - 1);
  const handleSkip = () => handleComplete();

  const handleComplete = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!auth.currentUser) return;
    setLoading(true);

    const path = `users/${auth.currentUser.uid}`;
    try {
      await updateDoc(doc(db, "users", auth.currentUser.uid), {
        ...formData,
        onboarded: true,
        updatedAt: serverTimestamp()
      });
      window.location.reload(); // Refresh to trigger route change
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-6 lg:p-12 font-sans overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,#A5B68D_0%,transparent_70%)]"></div>
        <div className="grid grid-cols-6 gap-20 rotate-12 -translate-y-20">
          {Array.from({ length: 24 }).map((_, i) => (
            <Sprout key={i} className="text-brand-primary" size={60} />
          ))}
        </div>
      </div>

      <div className="w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl shadow-brand-primary/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10 border border-border-base min-h-[600px]">
        {/* Left Branding */}
        <div className="lg:col-span-4 bg-brand-primary p-12 flex flex-col justify-between text-white border-r border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-accent/10 rounded-full -ml-12 -mb-12 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-brand-accent rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-brand-primary/20">
              {currentStep === 1 ? <TrendingUp className="text-brand-primary w-8 h-8" /> : 
               currentStep === 2 ? <Camera className="text-brand-primary w-8 h-8" /> :
               <LayoutDashboard className="text-brand-primary w-8 h-8" />}
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-4xl font-bold tracking-tight mb-4 leading-tight">
                  {currentStep === 1 ? "Farm Profile" : 
                   currentStep === 2 ? "AI Scanner Tutorial" :
                   "Field Health HQ"}
                </h1>
                <p className="text-brand-accent/80 font-medium leading-relaxed">
                  {currentStep === 1 ? "Help us customize your agricultural dashboard with precise operational data." : 
                   currentStep === 2 ? "Master the AI vision system to detect pests and diseases with professional accuracy." :
                   "Learn how to track treatments and monitor crop growth trends in real-time."}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10">
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map(s => (
                <div 
                  key={s} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${s === currentStep ? "w-8 bg-brand-accent" : "w-3 bg-white/20"}`} 
                />
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-white/40">
              <ShieldCheck className="text-brand-accent" size={16} />
              Step {currentStep} of 3
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-8 p-8 lg:p-16 overflow-y-auto max-h-[90vh]">
          <div className="flex justify-between items-center mb-8">
            <button 
              onClick={handleSkip}
              className="text-text-muted hover:text-brand-primary font-bold text-xs uppercase tracking-widest transition-colors"
            >
              Skip Onboarding
            </button>
            {currentStep > 1 && (
              <button 
                onClick={handleBack}
                className="text-text-muted hover:text-brand-primary font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
              >
                Back
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                onSubmit={(e) => { e.preventDefault(); handleNext(); }}
                className="flex flex-col gap-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5 md:col-span-2">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Full Identification</label>
                    <div className="relative group">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. John Sterling"
                        className="w-full pl-14 pr-6 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm"
                        value={formData.fullName}
                        onChange={e => setFormData({...formData, fullName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Farm Identity</label>
                    <div className="relative group">
                      <Home className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Green Valley Estates"
                        className="w-full pl-14 pr-6 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm"
                        value={formData.farmName}
                        onChange={e => setFormData({...formData, farmName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Primary Crop</label>
                    <div className="relative group">
                      <Sprout className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={20} />
                      <select 
                        required
                        className="w-full pl-14 pr-12 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm appearance-none cursor-pointer"
                        value={formData.primaryCrop}
                        onChange={e => setFormData({...formData, primaryCrop: e.target.value})}
                      >
                        <option value="">Select Crop...</option>
                        {crops.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Operational Area</label>
                    <div className="relative group">
                      <Maximize2 className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. 5 acres, 2 ha"
                        className="w-full pl-14 pr-6 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm"
                        value={formData.farmArea}
                        onChange={e => setFormData({...formData, farmArea: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 relative">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Location</label>
                    <div className="relative group">
                      <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                      <input 
                        type="text" 
                        required
                        placeholder="Type to search..."
                        className="w-full pl-14 pr-6 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm"
                        value={formData.locationName}
                        onChange={e => {
                          const val = e.target.value;
                          setFormData({...formData, locationName: val});
                          if (val.length > 0) {
                            const filtered = SUGGESTED_PLACES.filter(p => p.toLowerCase().includes(val.toLowerCase())).slice(0, 5);
                            setSuggestions(filtered);
                            setShowSuggestions(true);
                          } else {
                            setShowSuggestions(false);
                          }
                        }}
                      />
                      {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute z-50 top-full left-0 w-full mt-2 bg-white border-2 border-border-base rounded-2xl shadow-xl max-h-48 overflow-y-auto overflow-x-hidden">
                          {suggestions.map((p, i) => (
                            <button
                              key={i}
                              type="button"
                              className="w-full px-6 py-3 text-left hover:bg-brand-primary/5 text-sm font-semibold transition-colors border-b border-border-base last:border-none"
                              onClick={() => {
                                setFormData({...formData, locationName: p});
                                setShowSuggestions(false);
                              }}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Farming Method</label>
                    <div className="relative group">
                      <Leaf className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={20} />
                      <select 
                        required
                        className="w-full pl-14 pr-12 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm appearance-none cursor-pointer"
                        value={formData.organicStatus}
                        onChange={e => setFormData({...formData, organicStatus: e.target.value})}
                      >
                        <option value="Conventional">Conventional</option>
                        <option value="Organic">Certified Organic</option>
                        <option value="Transitioning">In Transition to Organic</option>
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] ml-1">Preferred language</label>
                    <div className="relative group">
                      <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={20} />
                      <select 
                        required
                        className="w-full pl-14 pr-12 py-5 bg-bg-muted/50 border-2 border-border-base rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-semibold text-sm appearance-none cursor-pointer"
                        value={formData.preferredLanguage}
                        onChange={e => setFormData({...formData, preferredLanguage: e.target.value})}
                      >
                        {languages.map(l => <option key={l} value={l}>{l}</option>)}
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-border-muted group-focus-within:text-brand-primary transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-primary text-white py-5 rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-primary/20 hover:-translate-y-1 transition-all group font-mono tracking-widest text-xs mt-4"
                >
                  NEXT: AI SCANNER SETUP
                  <ArrowRight size={18} className="text-brand-accent group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.form>
            )}

            {currentStep === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="flex flex-col gap-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-bg-muted/30 p-8 rounded-[2rem] border border-border-base flex flex-col gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                      <Camera className="text-brand-primary" size={22} />
                    </div>
                    <h3 className="font-bold text-text-main text-lg uppercase tracking-tight">Scanner Tips</h3>
                    <ul className="flex flex-col gap-3">
                      {[
                        "Ensure bright, natural light for clarity",
                        "Hold camera steady at 10-15cm distance",
                        "Focus on the affected spot or leaf",
                        "Avoid shadows or busy backgrounds"
                      ].map((tip, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed">
                          <Check size={14} className="text-brand-accent mt-0.5 shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-brand-primary/5 p-8 rounded-[2rem] border border-brand-primary/10 flex flex-col gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                      <Info className="text-brand-primary" size={22} />
                    </div>
                    <h3 className="font-bold text-brand-primary text-lg uppercase tracking-tight">AI Reliability</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Our models are trained on 1M+ agricultural data points. For critical decisions, we suggest consulting local agronomy specialists alongside AI insights.
                    </p>
                  </div>
                </div>

                <div className="w-full aspect-video bg-bg-muted/50 rounded-[2.5rem] border-4 border-dashed border-border-base flex items-center justify-center group hover:bg-brand-primary/5 hover:border-brand-primary/30 transition-all cursor-pointer">
                  <div className="text-center">
                    <Camera className="mx-auto mb-4 text-border-muted group-hover:text-brand-primary group-hover:rotate-12 transition-all" size={48} />
                    <p className="font-bold text-text-muted group-hover:text-brand-primary transition-colors text-sm uppercase tracking-widest">Tutorial Video Placeholder</p>
                  </div>
                </div>

                <button 
                  onClick={handleNext}
                  className="w-full bg-brand-primary text-white py-5 rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-primary/20 hover:-translate-y-1 transition-all group font-mono tracking-widest text-xs"
                >
                  NEXT: DASHBOARD OVERVIEW
                  <ArrowRight size={18} className="text-brand-accent group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="flex flex-col gap-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: LayoutDashboard, title: "Field Health", desc: "Monitor multi-spectrum health indices." },
                    { icon: TrendingUp, title: "Treatments", desc: "Track organic spray efficacy over time." },
                    { icon: Sprout, title: "Recommendations", desc: "Get AI-driven organic solutions." }
                  ].map((feature, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-border-base hover:shadow-xl hover:shadow-brand-primary/5 hover:-translate-y-1 transition-all group">
                      <div className="w-10 h-10 bg-brand-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-primary group-hover:text-white transition-all">
                        <feature.icon size={20} />
                      </div>
                      <h4 className="font-bold text-sm uppercase tracking-tight mb-2">{feature.title}</h4>
                      <p className="text-xs text-text-muted leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-brand-primary text-white p-10 rounded-[2.5rem] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4 leading-tight">Ready to Command Your Fields?</h3>
                    <p className="text-brand-accent/80 text-sm font-medium leading-relaxed mb-8 max-w-md">
                      Your dashboard is configured for {formData.farmName}. We'll now initialize your high-precision agricultural environment.
                    </p>
                  </div>
                </div>

                <button 
                  onClick={handleComplete}
                  disabled={loading}
                  className="w-full bg-brand-accent text-brand-primary py-5 rounded-[1.5rem] font-black flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-accent/20 hover:-translate-y-1 transition-all disabled:opacity-50 group font-mono tracking-[0.2em] text-xs"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : (
                    <>
                      FINALIZE & LAUNCH
                      <Check size={18} className="text-brand-primary group-hover:scale-125 transition-transform" />
                    </>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
