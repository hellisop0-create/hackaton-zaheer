import React from 'react';
import { Zap, Bot, BrainCircuit, Activity, Sparkles, ArrowLeft } from 'lucide-react';

export default function AIFeaturesPage({ onNavigate, onBack, user }) {
  const features = [
    {
      icon: <BrainCircuit className="text-brand-neon" size={28} />,
      title: "MediaPipe Real-Time Posture Tracking",
      description: "Our advanced computer vision uses AI landmarks to track your joints during workouts, providing instant form corrections.",
      badge: "Computer Vision"
    },
    {
      icon: <Bot className="text-purple-400" size={28} />,
      title: "PULSE RAG AI Fitness Coach",
      description: "Trained on elite athletic regimens and nutrition science papers, your personal chatbot provides tailored answers instantly.",
      badge: "Generative AI"
    },
    {
      icon: <Activity className="text-brand-neon" size={28} />,
      title: "Dynamic Muscle Load Forecasting",
      description: "Algorithms measure your historical exertion levels to predict fatigue rates and adjust weight recommendations.",
      badge: "Predictive Analytics"
    },
    {
      icon: <Sparkles className="text-purple-400" size={28} />,
      title: "Automated Macro & Diet Generation",
      description: "Neural networks map out precise caloric intakes and meal distributions optimized for your specific body goals.",
      badge: "Smart Nutrition"
    }
  ];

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
          <button onClick={() => onNavigate('vision-onboarding')} className="text-brand-neon hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
            AI Vision Onboarding
          </button>
          <button onClick={() => onNavigate('about')} className="hover:text-brand-neon transition cursor-pointer">About</button>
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
          <span className="bg-purple-950/50 text-purple-400 border border-purple-500/30 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-widest mb-4 inline-block">
            Next-Gen Fitness Tech
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4">
            Powered by <span className="text-brand-neon">Artificial Intelligence</span>
          </h1>
          <p className="text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Discover how PULSE AI transforms raw workout data into precision metrics, optimizing every single repetition.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-[#121215] border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-brand-neon/40 transition">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#18181C] rounded-2xl border border-white/5">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted bg-white/5 px-3 py-1 rounded-full">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{feat.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}