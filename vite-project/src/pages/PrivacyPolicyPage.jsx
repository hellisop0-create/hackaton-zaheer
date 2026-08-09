import React from 'react';
import { ArrowLeft, Zap, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PrivacyPolicyPage({ onBack, onNavigate }) {
  const { user, userProfile, logout } = useAuth();

  const handleLogout = async () => {
    if (logout) await logout();
  };

  const handleAuthAction = () => {
    if (user) {
      if (onNavigate) onNavigate('dashboard');
    } else {
      if (onNavigate) onNavigate('auth');
    }
  };

  const handleBackAction = () => {
    if (onBack) {
      onBack();
    } else if (onNavigate) {
      onNavigate('landing');
    } else {
      window.history.back();
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white flex flex-col font-sans selection:bg-brand-neon selection:text-black">
      
      {/* Exact Landing Page Sticky Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-16 py-4 bg-brand-dark/85 backdrop-blur-md border-b border-white/10">
        <div 
          className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer"
          onClick={() => user ? onNavigate && onNavigate('dashboard') : onNavigate && onNavigate('landing')}
        >
          <Zap className="text-brand-neon fill-brand-neon" size={22} />
          <span>PULSE <span className="text-brand-neon">AI</span></span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm text-gray-300 font-medium items-center">
          <button 
            onClick={() => onNavigate && onNavigate('ai-features')}
            className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
          >
            AI Features
          </button>
          
          <button 
            onClick={() => onNavigate && onNavigate('vision-onboarding')} 
            className="text-brand-neon hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
            AI Vision Onboarding
          </button>

          <button 
            onClick={() => onNavigate && onNavigate('about')}
            className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
          >
            About
          </button>
        </div>

        {user ? (
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate && onNavigate('dashboard')}
              className="flex items-center space-x-2 bg-[#18181C] hover:bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full transition cursor-pointer"
              title="Open User Dashboard"
            >
              {userProfile?.photoURL || user?.photoURL ? (
                <img 
                  src={userProfile?.photoURL || user?.photoURL} 
                  alt="Profile" 
                  className="w-6 h-6 rounded-full object-cover border border-brand-neon"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-brand-neon/20 border border-brand-neon flex items-center justify-center text-brand-neon text-xs font-bold">
                  <User size={12} />
                </div>
              )}
              <span className="text-xs font-bold text-white hidden sm:inline">
                {userProfile?.fullName || user?.displayName || 'Athlete'}
              </span>
            </button>
            <button 
              onClick={handleLogout}
              className="text-brand-muted hover:text-red-400 transition cursor-pointer p-2"
              title="Log Out"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleAuthAction}
            className="bg-brand-neon text-black font-bold px-6 py-2 rounded-full hover:brightness-110 transition cursor-pointer text-sm"
          >
            Start Free Trial
          </button>
        )}
      </nav>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto w-full px-6 lg:px-12 py-10 space-y-8 flex-1">
        
        <div className="space-y-4">
          <button 
            type="button"
            onClick={handleBackAction}
            className="text-gray-300 hover:text-white transition inline-flex items-center gap-2 text-xs font-bold cursor-pointer bg-[#121215] border border-white/10 px-4 py-2 rounded-xl shadow-lg hover:border-white/30"
          >
            <ArrowLeft size={16} /> Back
          </button>

          <div className="border-b border-white/10 pb-4">
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">Privacy Policy</h1>
            <p className="text-xs text-brand-muted mt-1">Last updated: August 9, 2026</p>
          </div>
        </div>

        <div className="bg-[#121215] border border-white/10 rounded-3xl p-8 space-y-6 text-gray-300 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider">1. Information Collection</h2>
            <p className="text-xs text-brand-muted">
              We collect information you provide during account creation, biometric form entries, and posture calibration imagery uploaded during AI onboarding.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider">2. Use of Telemetry Data</h2>
            <p className="text-xs text-brand-muted">
              Uploaded posture photos and biometric stats are processed securely via MediaPipe pipelines strictly to calculate your estimated BMI, alignment scores, and tailored coaching profiles.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider">3. Data Protection</h2>
            <p className="text-xs text-brand-muted">
              We deploy industry-standard encryption protocols and secure database restrictions to protect your personal information against unauthorized disclosure.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider">4. Contact & Inquiries</h2>
            <p className="text-xs text-brand-muted">
              For any questions regarding your data or privacy controls, reach out directly through the support channel in your user dashboard.
            </p>
          </section>
        </div>

      </main>

    </div>
  );
}