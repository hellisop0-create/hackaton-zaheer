import React from 'react';
import { Zap, ShieldCheck, Users, Target } from 'lucide-react';

export default function AboutPage({ onBack, onNavigate }) {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white font-sans selection:bg-brand-neon selection:text-black">
      
      {/* Integrated Sticky Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-16 py-4 bg-brand-dark/80 backdrop-blur-md border-b border-white/10">
        <div 
          className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer"
          onClick={() => onBack()}
        >
          <Zap className="text-brand-neon fill-brand-neon" size={22} />
          <span>PULSE <span className="text-brand-neon">AI</span></span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm text-gray-300 font-medium items-center">
          <button onClick={() => onBack()} className="hover:text-brand-neon transition cursor-pointer">Home</button>
          <button onClick={() => onNavigate('ai-features')} className="hover:text-brand-neon transition cursor-pointer">AI Features</button>
          <button onClick={() => onNavigate('vision-onboarding')} className="text-brand-neon hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
            AI Vision Onboarding
          </button>
        </div>

        <button 
          onClick={() => onNavigate('auth')}
          className="bg-brand-neon text-black font-bold px-6 py-2 rounded-full hover:brightness-110 transition cursor-pointer text-sm"
        >
          Get Started
        </button>
      </nav>

      {/* Page Content */}
      <div className="p-6 lg:p-12">
        <div className="max-w-4xl mx-auto text-center mb-16 mt-8">
          <span className="bg-brand-neon/10 text-brand-neon border border-brand-neon/20 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-widest mb-4 inline-block">
            About Pulse AI
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4">
            Redefining Fitness Through <span className="text-brand-neon">Smart Analytics</span>
          </h1>
          <p className="text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            PULSE AI was built by sports scientists, machine learning engineers, and fitness professionals dedicated to bringing elite coaching to everyone.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6">
            <div className="p-3 bg-[#18181C] rounded-2xl w-fit mb-4 text-brand-neon"><Target size={24} /></div>
            <h3 className="text-base font-bold mb-2">Precision First</h3>
            <p className="text-xs text-brand-muted leading-relaxed">Computer vision algorithms ensure every rep is counted accurately.</p>
          </div>
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6">
            <div className="p-3 bg-[#18181C] rounded-2xl w-fit mb-4 text-purple-400"><Users size={24} /></div>
            <h3 className="text-base font-bold mb-2">Community Driven</h3>
            <p className="text-xs text-brand-muted leading-relaxed">Built for all levels—from beginners to advanced bodybuilders.</p>
          </div>
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6">
            <div className="p-3 bg-[#18181C] rounded-2xl w-fit mb-4 text-brand-neon"><ShieldCheck size={24} /></div>
            <h3 className="text-base font-bold mb-2">Secure & Private</h3>
            <p className="text-xs text-brand-muted leading-relaxed">Your telemetry and physical metrics are protected by end-to-end encryption.</p>
          </div>
        </div>
      </div>
    </div>
  );
}