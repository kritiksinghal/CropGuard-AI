import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./components/Dashboard";
import Scanner from "./components/Scanner";
import Auth from "./components/Auth";
import KnowledgeBase from "./components/KnowledgeBase";
import Recommendations from "./components/Recommendations";
import FarmMap from "./components/FarmMap";
import PlantPlanner from "./components/PlantPlanner";
import Onboarding from "./components/Onboarding";
import Settings from "./components/Settings";
import { onSnapshot, doc } from "firebase/firestore";
import { db, auth } from "./lib/firebase";
import "./index.css";

import { FileText, Settings2 } from "lucide-react";

import { UserProvider, useUser } from "./UserContext";

function AppContent() {
  const { userProfile, loading: loadingProfile } = useUser();

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!userProfile ? <Auth /> : (userProfile.onboarded ? <Navigate to="/" replace /> : <Onboarding />)} 
        />
        <Route 
          path="/*" 
          element={
            userProfile ? (
              userProfile.onboarded ? (
                <AppLayout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/scanner" element={<Scanner />} />
                    <Route path="/map" element={<FarmMap />} />
                    <Route path="/planner" element={<PlantPlanner />} />
                    <Route path="/recommendations" element={<Recommendations />} />
                    <Route path="/knowledge" element={<KnowledgeBase />} />
                    <Route path="/reports" element={<div className="p-20 text-center animate-in fade-in slide-in-from-bottom-4"><div className="w-20 h-20 bg-bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6"><FileText className="text-brand-primary" size={32} /></div><h2 className="text-3xl font-bold text-brand-primary tracking-tight">Field Intelligence Reports</h2><p className="text-text-muted font-medium mt-2">Comprehensive crop yield and intervention analytics coming soon.</p></div>} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </AppLayout>
              ) : <Onboarding />
            ) : <Navigate to="/login" replace />
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
