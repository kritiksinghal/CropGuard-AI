import React, { useState, useMemo } from "react";
import { 
  Search, 
  Leaf, 
  HelpCircle, 
  MessageCircle, 
  BookOpen, 
  ChevronRight, 
  FileText,
  Star,
  Users,
  Compass,
  Clock,
  X,
  Tag,
  Calendar,
  ChevronLeft,
  Pin
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "motion/react";
import { categories, articles } from "../data/knowledgeBase";
import { KnowledgeArticle } from "../types";

export default function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Articles");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [activeQuestionLine, setActiveQuestionLine] = useState<number | null>(null);
  const [pinnedLineText, setPinnedLineText] = useState<string | null>(null);

  const resetAI = () => {
    setAiLoading(false);
    setAiResponse(null);
    setActiveQuestionLine(null);
    setPinnedLineText(null);
  };

  const askAI = async (prompt: string, context?: string) => {
    setAiLoading(true);
    setAiResponse(null);
    try {
      const response = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, context }),
      });
      const data = await response.json();
      setAiResponse(data.answer);
    } catch (error) {
      console.error("AI Error:", error);
      setAiResponse("Sorry, I encountered an error while trying to help. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const filteredArticles = useMemo(() => {
    return articles.filter(art => {
      const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = !selectedCategory || art.category === selectedCategory;
      
      const targetType = activeTab === "Protocols" ? "protocol" : "article";
      const matchesTab = art.type === targetType;
      
      return matchesSearch && matchesCategory && matchesTab;
    });
  }, [searchQuery, selectedCategory, activeTab]);

  const articlesRef = React.useRef<HTMLDivElement>(null);

  const handleCategoryClick = (categoryName: string) => {
    const isActive = selectedCategory === categoryName;
    setSelectedCategory(isActive ? null : categoryName);
    if (!isActive) {
      setTimeout(() => {
        articlesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const selectedArticle = useMemo(() => 
    articles.find(a => a.id === selectedArticleId), 
  [selectedArticleId]);

  const iconMap: Record<string, any> = {
    BookOpen,
    Leaf,
    Star,
    Compass
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500 pb-20">
      {/* Search Hero */}
      <section className="bg-brand-primary rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-xl shadow-brand-primary/10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/20 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <HelpCircle className="text-brand-accent w-12 h-12 mx-auto mb-6" />
          <h2 className="text-4xl font-bold tracking-tight mb-4 leading-tight">How can we help your field today?</h2>
          <p className="text-brand-accent font-medium mb-10 text-lg opacity-90">Access a global library of validated organic intervention protocols.</p>
          
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-brand-primary transition-colors" size={24} />
            <input 
              type="text" 
              placeholder="Search by pest, crop, or treatment..." 
              className="w-full pl-16 pr-6 py-5 bg-white rounded-2xl text-text-main font-bold text-lg focus:outline-none focus:ring-4 focus:ring-white/20 transition-all placeholder:text-text-muted border-none shadow-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Grid: Categories & Top Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Categories */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2 px-2">
            <h3 className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Knowledge Domains</h3>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory(null)}
                className="text-[10px] font-bold text-brand-secondary hover:underline"
              >
                Clear Filter
              </button>
            )}
          </div>
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || BookOpen;
            const isActive = selectedCategory === cat.name;
            return (
              <button 
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className={cn(
                  "group flex items-center justify-between p-5 bg-white border rounded-2xl hover:border-brand-accent hover:shadow-lg transition-all text-left shadow-sm",
                  isActive ? "border-brand-primary ring-2 ring-brand-primary/10 shadow-md" : "border-border-base"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-all group-hover:scale-105", cat.theme)}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-text-main group-hover:text-brand-primary transition-colors">{cat.name}</p>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mt-0.5">{cat.count} Resources</p>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "text-border-muted group-hover:text-brand-primary transition-all group-hover:translate-x-1",
                  isActive && "text-brand-primary translate-x-1"
                )} />
              </button>
            );
          })}

          {/* Removed Forum section as requested */}
        </div>

        {/* Right: Articles List */}
        <div ref={articlesRef} className="lg:col-span-8 bg-white border border-border-base rounded-[2.5rem] p-8 shadow-sm flex flex-col min-h-[600px]">
          <div className="flex justify-between items-center mb-10 border-b border-border-base">
            <div className="flex gap-6">
               {["Articles", "Protocols"].map(tab => (
                 <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "pb-4 text-[10px] font-bold uppercase tracking-widest transition-all relative px-2",
                    activeTab === tab ? "text-brand-primary" : "text-text-muted hover:text-text-main"
                  )}
                 >
                   {tab}
                   {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-primary rounded-full"></div>}
                 </button>
               ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
             {filteredArticles.length > 0 ? (
               filteredArticles.map((art) => (
                <div 
                  key={art.id} 
                  onClick={() => setSelectedArticleId(art.id)}
                  className="p-6 bg-bg-base/30 border border-border-base rounded-2xl hover:bg-white hover:border-brand-accent hover:shadow-lg transition-all group cursor-pointer relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex gap-2">
                       <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-border-base text-brand-secondary px-3 py-1.5 rounded-lg shadow-sm">
                         {art.category}
                       </span>
                       <span className={cn(
                         "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-sm border",
                         art.type === 'protocol' ? "bg-brand-primary/10 text-brand-primary border-brand-primary/20" : "bg-bg-muted text-text-muted border-border-base"
                       )}>
                         {art.type}
                       </span>
                     </div>
                     <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-border-base shadow-sm">
                        <Star size={14} className="text-amber-500 fill-amber-500" />
                        <span className="text-[10px] font-bold text-text-main">{art.rating}</span>
                     </div>
                  </div>
                  <h4 className="text-xl font-bold text-text-main group-hover:text-brand-primary transition-colors mb-2 leading-tight">{art.title}</h4>
                  <p className="text-sm text-text-muted mb-4 line-clamp-2">{art.summary}</p>
                  <div className="flex items-center gap-6 text-[10px] font-bold text-text-muted uppercase tracking-wider">
                     <div className="flex items-center gap-2"><Clock size={14} className="text-brand-accent" /> {art.readTime} READ</div>
                     <div className="flex items-center gap-2"><Users size={14} className="text-brand-accent" /> {art.views} VIEWS</div>
                     <div className="flex items-center gap-2 ml-auto text-brand-primary group-hover:translate-x-1 transition-transform">
                       EXPLORE PROTOCOL <ChevronRight size={14} />
                     </div>
                  </div>
                </div>
              ))
             ) : (
               <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 bg-bg-muted rounded-full flex items-center justify-center mb-4">
                    <Search className="text-text-muted" size={24} />
                  </div>
                  <p className="font-bold text-text-main">No resources found</p>
                  <p className="text-sm text-text-muted mt-1 mb-6">Try adjusting your filters or search query.</p>
                  
                  {searchQuery && (
                    <div className="flex flex-col items-center gap-4 p-6 bg-brand-primary/5 rounded-3xl border border-brand-primary/10 max-w-md">
                      <div className="flex items-center gap-2 text-brand-primary">
                        <MessageCircle size={20} />
                        <span className="font-bold">Ask CropGuard AI</span>
                      </div>
                      <p className="text-sm text-text-muted">
                        We couldn't find a direct article for <strong>"{searchQuery}"</strong>. 
                        Would you like AI to explain this topic to you?
                      </p>
                      <button 
                        onClick={() => askAI(`Explain the following topic in the context of organic farming: ${searchQuery}`)}
                        className="w-full py-3 bg-brand-primary text-white rounded-xl font-bold text-sm hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20 flex items-center justify-center gap-2"
                        disabled={aiLoading}
                      >
                        {aiLoading ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : "Explain this topic"}
                      </button>
                      
                      {aiResponse && !selectedArticleId && (
                        <div className="mt-4 p-4 bg-white border border-border-base rounded-xl text-sm text-text-main text-left animate-in slide-in-from-top-2 duration-300">
                          <ReactMarkdown>{aiResponse}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  )}
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end md:p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedArticleId(null)}
          >
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-full max-w-4xl h-full bg-bg-base overflow-y-auto shadow-2xl relative flex flex-col md:rounded-[2.5rem]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 z-20 bg-bg-base/80 backdrop-blur-md border-b border-border-base p-6 flex items-center justify-between">
                <button 
                  onClick={() => {
                    setSelectedArticleId(null);
                    resetAI();
                  }}
                  className="flex items-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest hover:text-brand-primary transition-colors"
                >
                  <ChevronLeft size={16} /> Back to Library
                </button>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border-base shadow-sm">
                    <X size={20} onClick={() => {
                      setSelectedArticleId(null);
                      resetAI();
                    }} className="text-text-muted" />
                  </button>
                </div>
              </div>

              <div className="p-8 md:p-12 lg:p-16 max-w-3xl mx-auto w-full">
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] bg-brand-primary text-white px-4 py-2 rounded-full">
                    {selectedArticle.category}
                  </span>
                  <div className="flex items-center gap-2 text-text-muted text-[10px] font-bold uppercase tracking-widest">
                    <Calendar size={14} className="text-brand-accent" />
                    Last Updated: {selectedArticle.lastUpdated}
                  </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-brand-primary mb-6 leading-[1.1] tracking-tight">
                  {selectedArticle.title}
                </h1>

                <div className="flex flex-wrap gap-3 mb-12">
                  {selectedArticle.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border-base rounded-lg text-[10px] font-bold text-text-main shadow-sm">
                      <Tag size={12} className="text-brand-accent" />
                      {tag.toUpperCase()}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-4">
                  {selectedArticle.content.split('\n').filter(line => line.trim()).map((line, idx) => (
                    <div 
                      key={idx}
                      className={cn(
                        "group relative p-4 rounded-2xl transition-all border border-transparent hover:bg-white hover:border-border-base hover:shadow-sm",
                        activeQuestionLine === idx && "bg-white border-brand-primary/20 shadow-md ring-1 ring-brand-primary/10"
                      )}
                    >
                      <div className="markdown-body">
                        <ReactMarkdown>{line}</ReactMarkdown>
                      </div>
                      
                      {/* Pin/Ask Action */}
                      <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => {
                            setActiveQuestionLine(idx);
                            setPinnedLineText(line);
                            askAI(`Explain this specific part of the article: "${line}"`, selectedArticle.content);
                          }}
                          className={cn(
                            "p-2 bg-white border border-border-base rounded-xl shadow-sm hover:text-brand-primary hover:border-brand-primary transition-all flex items-center gap-2 text-[10px] font-bold",
                            activeQuestionLine === idx && "text-brand-primary border-brand-primary"
                          )}
                        >
                          <Pin size={12} className={cn(activeQuestionLine === idx && "fill-brand-primary")} />
                          {activeQuestionLine === idx ? "PINNED" : "PIN & EXPLAIN"}
                        </button>
                      </div>

                      {/* AI Response for this line */}
                      <AnimatePresence>
                        {activeQuestionLine === idx && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/10 text-sm relative">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveQuestionLine(null);
                                }}
                                className="absolute top-4 right-4 text-text-muted hover:text-brand-primary transition-colors"
                              >
                                <X size={16} />
                              </button>
                              <div className="flex items-center gap-2 mb-4 text-brand-primary">
                                <div className="w-8 h-8 rounded-lg bg-brand-primary text-white flex items-center justify-center">
                                  <MessageCircle size={16} />
                                </div>
                                <span className="font-bold text-[10px] uppercase tracking-wider">CropGuard AI Explanation</span>
                              </div>
                              {aiLoading ? (
                                <div className="flex gap-2 items-center py-2 px-2">
                                  <div className="w-2 h-2 bg-brand-primary/40 rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-brand-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                  <div className="w-2 h-2 bg-brand-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                </div>
                              ) : (
                                <div className="prose prose-sm text-text-main max-w-none">
                                  <ReactMarkdown>{aiResponse || "No explanation available."}</ReactMarkdown>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
                
                <div className="mt-16 p-8 bg-brand-primary rounded-[2.5rem] text-white flex flex-col gap-8 shadow-xl shadow-brand-primary/20 border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-accent/20 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-2">Do you have any other further questions?</h3>
                    <p className="text-brand-accent text-sm font-medium opacity-90 max-w-xl">
                      Our intelligence engine can provide deep-dives into any section or explain broader concepts grounded in organic best practices.
                    </p>
                  </div>

                  <div className="relative group w-full">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40">
                      <MessageCircle size={20} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Ask anything about this document..." 
                      className="w-full pl-16 pr-24 py-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white font-bold text-lg focus:outline-none focus:ring-4 focus:ring-white/10 transition-all placeholder:text-white/30"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          askAI(e.currentTarget.value, selectedArticle?.content);
                          e.currentTarget.value = "";
                          // Scroll into view if there's a response area or we can use a dedicated modal/toast
                        }
                      }}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                       <kbd className="hidden sm:inline-flex h-8 select-none items-center gap-1 rounded border border-white/20 bg-white/5 px-2 font-mono text-[10px] font-medium text-white/50 opacity-100">
                        <span className="text-xs">↵</span> ENTER
                      </kbd>
                    </div>
                  </div>

                  {aiResponse && activeQuestionLine === null && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 bg-white border border-border-base rounded-[2rem] text-text-main shadow-2xl animate-in fade-in duration-500"
                    >
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border-base">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shadow-lg shadow-brand-primary/20">
                            <MessageCircle size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest leading-none mb-1">CropGuard Assistant</p>
                            <p className="font-bold text-text-main">Protocol Intelligence</p>
                          </div>
                        </div>
                        <button onClick={() => setAiResponse(null)} className="p-2 hover:bg-bg-muted rounded-lg transition-colors">
                          <X size={18} className="text-text-muted" />
                        </button>
                      </div>
                      <div className="prose prose-sm max-w-none">
                        <ReactMarkdown>{aiResponse}</ReactMarkdown>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
