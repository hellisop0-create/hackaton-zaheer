import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AIFeaturesPage from './pages/AIFeaturesPage'; 
import AboutPage from './pages/AboutPage';
import VisionOnboardingPage from './pages/VisionOnboardingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import AIChatDrawer from './pages/AIChatDrawer';
import { MessageSquare } from 'lucide-react';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { currentUser } = useAuth();

  // Centralized navigation function
  const handleNavigate = (page) => {
    const protectedPages = ['dashboard', 'vision-onboarding'];

    if (protectedPages.includes(page) && !currentUser && page !== 'auth') {
      alert("Please login first");
      setCurrentPage('auth');
      return;
    }

    setCurrentPage(page);
  };

  // Protected AI Chat Drawer toggle
  const handleToggleChat = () => {
    if (!currentUser) {
      alert("Please login first");
      setCurrentPage('auth');
      return;
    }
    setIsChatOpen(true);
  };

  // Route Renderer
  let currentView;
  if (currentPage === 'admin') {
    currentView = <AdminDashboardPage onNavigate={(page) => handleNavigate(page)} />;
  } else if (currentPage === 'admin-login') {
    currentView = <AdminLoginPage onLoginSuccess={() => handleNavigate('admin')} onBack={() => handleNavigate('landing')} />;
  } else if (currentPage === 'vision-onboarding') {
    currentView = <VisionOnboardingPage onComplete={() => handleNavigate('dashboard')} onBack={() => handleNavigate('landing')} onNavigate={(page) => handleNavigate(page)} />;
  } else if (currentPage === 'dashboard') {
    currentView = (
      <DashboardPage 
        onLogout={() => handleNavigate('landing')} 
        onNavigate={(page) => handleNavigate(page)} 
      />
    );
  } else if (currentPage === 'auth') {
    currentView = (
      <AuthPage 
        onAuthSuccess={() => setCurrentPage('dashboard')} 
        onBack={() => handleNavigate('landing')} 
      />
    );
  } else if (currentPage === 'ai-features') {
    currentView = <AIFeaturesPage onNavigate={(page) => handleNavigate(page)} onBack={() => handleNavigate('landing')} />;
  } else if (currentPage === 'about') {
    currentView = <AboutPage onNavigate={(page) => handleNavigate(page)} onBack={() => handleNavigate('landing')} />;
  } else if (currentPage === 'privacy-policy') {
    currentView = <PrivacyPolicyPage onBack={() => handleNavigate('landing')} onNavigate={(page) => handleNavigate(page)} />;
  } else if (currentPage === 'terms-of-service') {
    currentView = <TermsAndConditionsPage onBack={() => handleNavigate('landing')} onNavigate={(page) => handleNavigate(page)} />;
  } else {
    currentView = <LandingPage onNavigate={(page) => handleNavigate(page)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-white">
      {/* Active Page View */}
      {currentView}

      {/* Global Floating Action Button for AI Chat */}
      <button 
        onClick={handleToggleChat}
        className="fixed bottom-6 right-6 z-50 bg-brand-neon text-black p-4 rounded-full shadow-2xl hover:scale-105 transition flex items-center gap-2 font-bold cursor-pointer"
        title="Open AI Fitness Coach"
      >
        <MessageSquare size={20} />
        <span className="text-xs hidden sm:inline">Ask AI Coach</span>
      </button>

      {/* Global AI RAG Chat Drawer */}
      <AIChatDrawer isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}