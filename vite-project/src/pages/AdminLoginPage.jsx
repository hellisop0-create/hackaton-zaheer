import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowLeft, AlertCircle } from 'lucide-react';

export default function AdminLoginPage({ onLoginSuccess, onBack }) {
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState(false);

  const SECRET_ADMIN_PASS = "zaheer1";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adminPassword === SECRET_ADMIN_PASS) {
      setError(false);
      onLoginSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex items-center justify-center px-6 selection:bg-red-500 selection:text-black font-sans">
      <div className="max-w-md w-full bg-[#121215] border border-white/10 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="text-brand-muted hover:text-white transition flex items-center gap-1 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
          <div className="w-10 h-10 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
            <ShieldCheck size={20} />
          </div>
        </div>

        <div>
          <h1 className="text-xl font-black uppercase tracking-wider text-white">Admin Enclave Login</h1>
          <p className="text-xs text-brand-muted mt-1">Restricted area. Enter administrator credentials to proceed.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-brand-muted uppercase flex items-center gap-1">
              <Lock size={12} /> Admin Secret Passcode
            </label>
            <input 
              type="password"
              required
              placeholder="Enter admin password..."
              value={adminPassword}
              onChange={(e) => { setAdminPassword(e.target.value); setError(false); }}
              className="w-full bg-[#18181C] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-red-500"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-xl text-xs">
              <AlertCircle size={14} className="shrink-0" />
              <span>Invalid admin password. Access denied.</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-3 bg-red-500 text-black font-black uppercase tracking-wider rounded-xl text-xs hover:opacity-90 transition cursor-pointer"
          >
            Authenticate & Access Panel
          </button>
        </form>

      </div>
    </div>
  );
}