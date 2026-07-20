import React, { useState } from "react";
import { Settings2, Trash2, AlertTriangle, Shield, CheckCircle2 } from "lucide-react";
import { useUser } from "../UserContext";
import { auth, db, handleFirestoreError, OperationType } from "../lib/firebase";
import { deleteUser, signOut } from "firebase/auth";
import { doc, deleteDoc } from "firebase/firestore";
import { cn } from "../lib/utils";

export default function Settings() {
  const { userProfile } = useUser();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteAccount = async () => {
    const user = auth.currentUser;
    if (!user) return;

    setIsDeleting(true);
    setError(null);

    try {
      // 1. Delete Firestore Profile
      const profilePath = `users/${user.uid}`;
      try {
        await deleteDoc(doc(db, "users", user.uid));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, profilePath);
      }

      // 2. Delete Auth User
      await deleteUser(user);
      
      // Redirect happens automatically if user auth state changes or via App.tsx logic
    } catch (err: any) {
      console.error("Delete account error:", err);
      if (err.code === 'auth/requires-recent-login') {
        setError("For security reasons, you must have logged in recently to delete your account. Please log out and log back in, then try again.");
      } else {
        setError(err.message || "An error occurred while deleting your account.");
      }
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center">
          <Settings2 className="text-brand-primary" size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-brand-primary tracking-tight">System Configuration</h1>
          <p className="text-text-muted font-medium mt-1">Manage your farmer profile and account security settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Profile Info Section */}
        <div className="bg-white border border-border-base rounded-[2.5rem] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-brand-secondary" size={24} />
            <h2 className="text-2xl font-bold text-text-main tracking-tight">Account Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-bg-muted/50 rounded-2xl border border-border-base">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-2">Authenticated Email</span>
              <span className="text-lg font-bold text-text-main">{userProfile?.email}</span>
            </div>
            <div className="p-6 bg-bg-muted/50 rounded-2xl border border-border-base">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-2">Display Name</span>
              <span className="text-lg font-bold text-text-main">{userProfile?.fullName}</span>
            </div>
            <div className="p-6 bg-bg-muted/50 rounded-2xl border border-border-base">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-2">Farm Identity</span>
              <span className="text-lg font-bold text-text-main">{userProfile?.farmName || "Not configured"}</span>
            </div>
            <div className="p-6 bg-bg-muted/50 rounded-2xl border border-border-base">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-2">Primary Crop</span>
              <span className="text-lg font-bold text-text-main">{userProfile?.primaryCrop || "Not configured"}</span>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white border border-red-100 rounded-[2.5rem] p-8 shadow-sm overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <AlertTriangle size={120} />
          </div>

          <div className="flex items-center gap-3 mb-6 relative">
            <Trash2 className="text-red-500" size={24} />
            <h2 className="text-2xl font-bold text-red-600 tracking-tight">Danger Zone</h2>
          </div>

          <p className="text-text-dark font-semibold mb-8 max-w-xl leading-relaxed">
            Deleting your account is permanent. All your farm data, scan history, and personalized plant plans will be immediately removed and cannot be recovered.
          </p>

          {!showConfirmDelete ? (
            <button 
              onClick={() => setShowConfirmDelete(true)}
              className="px-8 py-4 bg-red-50 text-red-600 font-bold rounded-2xl border-2 border-red-100 hover:bg-red-100 transition-all flex items-center gap-2"
            >
              <Trash2 size={20} />
              Request Permanent Deletion
            </button>
          ) : (
            <div className="p-8 bg-red-50 border-2 border-red-200 rounded-[2rem] animate-in zoom-in-95 duration-200">
              <div className="flex items-start gap-4 mb-8">
                <div className="bg-red-100 p-3 rounded-xl flex-shrink-0">
                  <AlertTriangle className="text-red-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-red-700 text-lg">Are you absolutely sure?</h3>
                  <p className="text-red-700/70 font-bold text-sm mt-1">This action will result in the loss of all precision data. This cannot be undone.</p>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-white border border-red-200 text-red-600 rounded-xl font-bold text-sm flex items-center gap-3 shadow-sm">
                  <AlertTriangle size={18} />
                  {error}
                </div>
              )}

              <div className="flex flex-wrap gap-4">
                <button 
                  disabled={isDeleting}
                  onClick={handleDeleteAccount}
                  className={cn(
                    "px-8 py-4 bg-red-600 text-white font-bold rounded-2xl shadow-lg shadow-red-200 hover:bg-red-700 transition-all flex items-center gap-2",
                    isDeleting && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {isDeleting ? "Processing..." : "Confirm & Delete Everything"}
                </button>
                <button 
                  disabled={isDeleting}
                  onClick={() => {
                    setShowConfirmDelete(false);
                    setError(null);
                  }}
                  className="px-8 py-4 bg-white text-text-dark font-bold rounded-2xl border-2 border-border-base hover:border-brand-primary transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-12 text-center text-[10px] font-bold text-text-muted uppercase tracking-[0.3em]">
        AgroPulse Precision v1.0.4 • Security Layer Enabled
      </div>
    </div>
  );
}
