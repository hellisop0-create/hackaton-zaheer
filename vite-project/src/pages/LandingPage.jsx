import React, { useState } from 'react';
import {
  Dumbbell,
  Flame,
  Activity,
  UserCheck,
  Users,
  Apple,
  ArrowRight,
  Zap,
  User,
  LogOut,
  Send,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage({ onNavigate }) {
  const { user, userProfile, logout } = useAuth();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (page) => {
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleAction = (e) => {
    if (e) {
      e.preventDefault();
    }

    setMobileMenuOpen(false);

    if (user) {
      if (onNavigate) {
        onNavigate('dashboard');
      }
    } else {
      if (onNavigate) {
        onNavigate('auth');
      }
    }
  };

  const handleLogout = async () => {
    setMobileMenuOpen(false);

    if (logout) {
      await logout();
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (newsletterEmail.trim()) {
      setIsSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-brand-dark/90 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-6 lg:px-16 py-4">

          {/* Logo */}
          <button
            type="button"
            className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer bg-transparent border-none text-white"
            onClick={() => navigate(user ? 'dashboard' : 'landing')}
          >
            <Zap
              className="text-brand-neon fill-brand-neon"
              size={22}
            />

            <span>
              PULSE <span className="text-brand-neon">AI</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 text-sm text-gray-300 font-medium items-center">

            <a
              href="#services"
              className="hover:text-brand-neon transition"
            >
              Services
            </a>

            <button
              type="button"
              onClick={() => navigate('ai-features')}
              className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
            >
              AI Features
            </button>

            <button
              type="button"
              onClick={() => navigate('vision-onboarding')}
              className="text-brand-neon hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 font-bold bg-transparent border-none"
            >
              <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
              AI Vision Onboarding
            </button>

            <button
              type="button"
              onClick={() => navigate('about')}
              className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
            >
              About
            </button>
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center">

            {user ? (
              <div className="flex items-center space-x-4">

                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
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

                  <span className="text-xs font-bold text-white">
                    {userProfile?.fullName ||
                      user?.displayName ||
                      'Athlete'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-brand-muted hover:text-red-400 transition cursor-pointer p-2"
                  title="Log Out"
                >
                  <LogOut size={18} />
                </button>

              </div>
            ) : (
              <button
                type="button"
                onClick={handleAction}
                className="bg-brand-neon text-black font-bold px-6 py-2 rounded-full hover:brightness-110 transition cursor-pointer text-sm"
              >
                Start Free Trial
              </button>
            )}

          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-[#18181C] border border-white/10 text-white hover:text-brand-neon hover:border-brand-neon/40 transition"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>

        {/* ================= MOBILE MENU ================= */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0d0d10] px-6 py-5">

            <div className="flex flex-col gap-2">

              {/* Services */}
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:text-brand-neon hover:bg-white/5 transition"
              >
                Services
              </a>

              {/* AI Features */}
              <button
                type="button"
                onClick={() => navigate('ai-features')}
                className="flex items-center text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:text-brand-neon hover:bg-white/5 transition bg-transparent border-none"
              >
                AI Features
              </button>

              {/* Vision */}
              <button
                type="button"
                onClick={() => navigate('vision-onboarding')}
                className="flex items-center gap-2 text-left px-4 py-3 rounded-xl text-sm font-bold text-brand-neon hover:bg-brand-neon/5 transition bg-transparent border-none"
              >
                <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
                AI Vision Onboarding
              </button>

              {/* About */}
              <button
                type="button"
                onClick={() => navigate('about')}
                className="flex items-center text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:text-brand-neon hover:bg-white/5 transition bg-transparent border-none"
              >
                About
              </button>

              <div className="border-t border-white/10 my-2" />

              {/* User options */}
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="flex items-center gap-3 text-left px-4 py-3 rounded-xl bg-[#18181C] border border-white/10 hover:border-brand-neon/30 transition"
                  >
                    {userProfile?.photoURL || user?.photoURL ? (
                      <img
                        src={
                          userProfile?.photoURL ||
                          user?.photoURL
                        }
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover border border-brand-neon"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-neon/20 border border-brand-neon flex items-center justify-center text-brand-neon">
                        <User size={15} />
                      </div>
                    )}

                    <div>
                      <p className="text-xs text-brand-muted">
                        Signed in as
                      </p>

                      <p className="text-sm font-bold text-white">
                        {userProfile?.fullName ||
                          user?.displayName ||
                          'Athlete'}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition bg-transparent border-none"
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleAction}
                  className="w-full bg-brand-neon text-black font-black px-6 py-3 rounded-xl hover:brightness-110 transition text-sm uppercase"
                >
                  Start Free Trial
                </button>
              )}

            </div>
          </div>
        )}
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative min-h-[85vh] flex flex-col justify-between border-b border-white/10">

        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1800&auto=format&fit=crop"
            alt="Hero Fitness Background"
            className="w-full h-full object-cover object-top brightness-90"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-black/40" />

          <div className="absolute inset-0 bg-amber-600/10 mix-blend-color-dodge" />
        </div>

        <div className="relative z-10 px-6 lg:px-16 py-16 my-auto max-w-3xl">

          <div className="inline-flex items-center gap-2 bg-black/60 border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-neon mb-6 backdrop-blur-md">
            <Zap size={14} className="fill-brand-neon" />
            #1 RATED TRAINING CLUB
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] uppercase mb-6">
            BECOME THE BEST
            <br />
            VERSION OF
            <br />
            YOURSELF
          </h1>

          <p className="text-gray-300 text-sm sm:text-base mb-8 max-w-lg leading-relaxed">
            Personalized training, world-class coaches, and a community
            that pushes you further. Your transformation starts today.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">

            <button
              type="button"
              onClick={handleAction}
              className="flex items-center gap-2 bg-brand-neon text-black font-extrabold px-8 py-3.5 rounded-full hover:brightness-110 transition cursor-pointer text-sm"
            >
              {user ? 'Open Dashboard' : 'Start Training'}
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => navigate('about')}
              className="border border-white/30 bg-black/40 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition cursor-pointer backdrop-blur-md text-sm"
            >
              Learn More
            </button>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/15 max-w-md">

            <div>
              <p className="text-3xl font-black text-white tracking-tight">
                12K+
              </p>
              <p className="text-xs text-gray-400 font-medium mt-1">
                Active Members
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-white tracking-tight">
                50+
              </p>
              <p className="text-xs text-gray-400 font-medium mt-1">
                Expert Trainers
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-white tracking-tight">
                98%
              </p>
              <p className="text-xs text-gray-400 font-medium mt-1">
                Goal Success
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="px-6 lg:px-16 py-20 bg-brand-dark border-t border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">

          <div>
            <p className="text-xs font-extrabold text-brand-neon tracking-widest uppercase mb-2">
              WHAT WE OFFER
            </p>

            <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tight">
              Training built for every goal
            </h2>
          </div>

          <p className="text-brand-muted text-sm max-w-xs mt-4 md:mt-0 font-medium">
            From raw strength to mindful recovery — choose the path
            that moves you forward.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Strength */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <Dumbbell className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Strength Training
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              Build raw power and lean muscle with progressive overload
              programs guided by certified coaches.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

          {/* Cardio */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <Flame className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Cardio & HIIT
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              Torch calories and boost endurance with high-intensity
              sessions that keep your heart racing.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

          {/* Yoga */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <Activity className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Yoga & Mobility
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              Improve flexibility, balance, and focus through guided
              flows for body and mind.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

          {/* Trainer */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <UserCheck className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Personal Trainer
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              One-on-one coaching tailored to your body, your schedule,
              and your ambitions.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

          {/* Group */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <Users className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Group Classes
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              Train harder together. High-energy group workouts that
              build community and accountability.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

          {/* Nutrition */}
          <div className="bg-brand-card p-7 rounded-2xl border border-brand-cardBorder transition">
            <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-cardBorder flex items-center justify-center mb-5">
              <Apple className="text-brand-neon" size={22} />
            </div>

            <h3 className="text-lg font-extrabold mb-2">
              Nutrition Coaching
            </h3>

            <p className="text-brand-muted text-xs leading-relaxed mb-6">
              Fuel your results with personalized meal plans designed
              by our in-house dietitians.
            </p>

            <div className="text-brand-neon/80 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 bg-brand-neon/10 px-3 py-1 rounded-lg">
              Included in Plan
            </div>
          </div>

        </div>
      </section>

      {/* ================= SIGN UP ================= */}
      <section
        id="signup"
        className="bg-brand-neon text-black px-6 lg:px-16 py-16"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-xs font-black tracking-widest uppercase mb-2">
              NO COMMITMENT
            </p>

            <h2 className="text-4xl lg:text-5xl font-black uppercase mb-6 leading-none tracking-tight">
              Sign up for a free session
            </h2>

            <p className="font-semibold text-black/80 text-sm mb-6 max-w-md leading-relaxed">
              Book your first workout on us. Meet a coach, tour the
              facility, and feel the energy before you commit.
            </p>

            <ul className="space-y-3 font-bold text-xs uppercase tracking-wider">
              <li>✓ Personalized fitness assessment</li>
              <li>✓ Guided trial workout</li>
              <li>✓ Nutrition consultation</li>
            </ul>
          </div>

          <div className="bg-brand-dark text-white p-8 rounded-3xl border border-brand-cardBorder shadow-2xl">

            <form
              className="space-y-4"
              onSubmit={handleAction}
            >

              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Carter"
                  className="w-full bg-brand-card border border-brand-cardBorder rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-medium text-brand-muted mb-1">
                    Phone
                  </label>

                  <input
                    type="text"
                    placeholder="+1 (555) 000"
                    className="w-full bg-brand-card border border-brand-cardBorder rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-brand-muted mb-1">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="you@mail.com"
                    className="w-full bg-brand-card border border-brand-cardBorder rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-neon text-white placeholder-brand-muted/50"
                  />
                </div>

              </div>

              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">
                  Service of Interest
                </label>

                <select className="w-full bg-brand-card border border-brand-cardBorder rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-neon text-white">
                  <option>Strength Training</option>
                  <option>Cardio & HIIT</option>
                  <option>Yoga & Mobility</option>
                  <option>Nutrition Coaching</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-neon text-black font-black py-3.5 rounded-xl hover:brightness-110 transition mt-2 cursor-pointer uppercase text-sm"
              >
                Claim My Free Session →
              </button>

              <p className="text-[10px] text-center text-brand-muted mt-2">
                No credit card required. Cancel anytime.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10 bg-[#0d0d10] px-6 lg:px-16 py-12">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center pb-12 border-b border-white/10">

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-white">
              Stay Ahead of the Curve
            </h4>

            <p className="text-xs text-brand-muted mt-1">
              Subscribe to receive exclusive workout drops,
              nutritional insights, and AI coaching updates directly
              to your inbox.
            </p>
          </div>

          <div>

            {isSubscribed ? (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl text-xs font-bold">
                <CheckCircle2 size={16} />

                <span>
                  Successfully subscribed! Welcome to the Pulse roster.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex gap-2"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) =>
                    setNewsletterEmail(e.target.value)
                  }
                  className="flex-1 bg-brand-card border border-brand-cardBorder rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-neon placeholder-brand-muted/50"
                />

                <button
                  type="submit"
                  className="bg-brand-neon text-black font-bold px-6 py-3 rounded-xl text-xs hover:brightness-110 transition cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  Subscribe
                  <Send size={14} />
                </button>
              </form>
            )}

          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">

          <p>
            © 2026 Pulse AI Engine. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">

            <button
              type="button"
              onClick={() => navigate('privacy-policy')}
              className="hover:text-white transition cursor-pointer bg-transparent border-none text-brand-muted"
            >
              Privacy Policy
            </button>

            <button
              type="button"
              onClick={() => navigate('terms-of-service')}
              className="hover:text-white transition cursor-pointer bg-transparent border-none text-brand-muted"
            >
              Terms of Service
            </button>

            <button
              type="button"
              onClick={() => navigate('admin-login')}
              className="text-red-400 hover:text-red-300 font-bold transition cursor-pointer bg-transparent border-none"
            >
              Admin Portal
            </button>

          </div>
        </div>
      </footer>

    </div>
  );
}
