import React, { useState } from 'react';
import { Zap, Eye, EyeOff, ChevronRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ onAuthSuccess, onBack }) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState('Weight Loss');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup, login, loginWithGoogle } = useAuth();

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle(); 
      if (onAuthSuccess) {
        onAuthSuccess();
      }
    } catch (err) {
      console.error("Google sign-in error:", err.message);
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        const fullName = `${firstName} ${lastName}`.trim() || 'Fitness Enthusiast';
        await signup(email, password, fullName, goal);
      } else {
        await login(email, password);
      }
      
      if (onAuthSuccess) {
        onAuthSuccess();
      }
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex items-center justify-center p-4 lg:p-8 font-sans selection:bg-brand-neon selection:text-black relative">
      
      {onBack && (
        <div className="absolute top-6 left-6 z-20">
          <button 
            type="button"
            onClick={onBack}
            className="text-brand-muted hover:text-white transition flex items-center gap-1.5 text-xs font-bold cursor-pointer bg-[#121215] border border-white/10 px-4 py-2 rounded-xl shadow-lg"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>
      )}

      <div className="w-full max-w-4xl bg-[#121215] rounded-3xl border border-white/10 shadow-2xl overflow-hidden grid md:grid-cols-12 min-h-[580px] mt-12 sm:mt-0">
        
        <div className="md:col-span-5 relative bg-gradient-to-br from-purple-950/70 via-stone-900 to-black p-8 flex flex-col justify-between overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-neon/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center space-x-2 font-black text-lg tracking-wider">
            <Zap className="text-brand-neon fill-brand-neon" size={20} />
            <span>PULSE <span className="text-brand-neon">AI</span></span>
          </div>

          <div className="relative z-10 my-8">
            <h2 className="text-2xl font-black tracking-tight mb-2">Get Started with Us</h2>
            <p className="text-xs text-brand-muted mb-8 leading-relaxed">
              Complete these simple steps to initialize your personalized AI training workspace.
            </p>

            <div className="space-y-3">
              <div className={`p-3.5 rounded-2xl flex items-center justify-between border transition ${isSignUp ? 'bg-white text-black border-white' : 'bg-brand-card/60 text-white border-white/10'}`}>
                <div className="flex items-center space-x-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${isSignUp ? 'bg-black text-white' : 'bg-white/10 text-white'}`}>
                    1
                  </span>
                  <span className="text-xs font-bold">Sign up your account</span>
                </div>
                <ChevronRight size={14} className={isSignUp ? 'text-black' : 'text-brand-muted'} />
              </div>

              <div className="p-3.5 rounded-2xl bg-[#18181B]/80 text-brand-muted border border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-brand-muted">
                    2
                  </span>
                  <span className="text-xs font-medium">Body Analysis & MediaPipe</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#18181B]/80 text-brand-muted border border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-brand-muted">
                    3
                  </span>
                  <span className="text-xs font-medium">Generate AI Workout & Diet</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-[11px] text-brand-muted">
            Protected by end-to-end AI encryption.
          </div>
        </div>

        <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center bg-[#0F0F12]">
          <div className="mb-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-1">
              {isSignUp ? 'Sign Up Account' : 'Welcome Back'}
            </h3>
            <p className="text-xs text-brand-muted">
              {isSignUp ? 'Enter your personal details to create your workspace.' : 'Sign in to access your workout metrics.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              type="button" 
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="col-span-2 flex items-center justify-center gap-2 bg-[#18181C] hover:bg-white/10 border border-white/10 rounded-xl py-2.5 text-xs font-semibold text-white transition cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Continue with Google
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-white/10 w-full" />
            <span className="bg-[#0F0F12] px-3 text-[11px] text-brand-muted font-medium uppercase">Or</span>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3 rounded-xl mb-4 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-brand-muted mb-1">First Name</label>
                  <input 
                    type="text" 
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="eg. John" 
                    className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/40"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-brand-muted mb-1">Last Name</label>
                  <input 
                    type="text" 
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="eg. Francisco" 
                    className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/40"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-medium text-brand-muted mb-1">Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eg. johnfrans@gmail.com" 
                className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/40"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-brand-muted mb-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password" 
                  className="w-full bg-[#18181C] border border-white/10 rounded-xl pl-3.5 pr-10 py-2.5 text-xs focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/40"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-brand-muted hover:text-white transition cursor-pointer"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {isSignUp && <p className="text-[10px] text-brand-muted mt-1">Must be at least 8 characters.</p>}
            </div>

            {isSignUp && (
              <div>
                <label className="block text-[11px] font-medium text-brand-muted mb-1">Primary Goal</label>
                <select 
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-[#18181C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-neon text-white cursor-pointer"
                >
                  <option value="Weight Loss">Weight Loss / Shredding</option>
                  <option value="Muscle Gain">Muscle Gain / Hypertrophy</option>
                  <option value="Maintenance">Body Recomposition & Maintenance</option>
                </select>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-brand-neon text-black font-extrabold py-3 rounded-xl hover:brightness-110 transition mt-2 cursor-pointer text-xs uppercase tracking-wider"
            >
              {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Log In')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-brand-muted hover:text-brand-neon transition cursor-pointer"
            >
              {isSignUp ? (
                <>Already have an account? <span className="text-white font-bold underline">Log in</span></>
              ) : (
                <>Don't have an account? <span className="text-white font-bold underline">Sign up</span></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}