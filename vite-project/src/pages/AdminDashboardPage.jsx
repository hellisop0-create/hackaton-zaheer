import React, { useState } from 'react';
import { 
  Users, 
  BarChart3, 
  ShieldAlert, 
  FileText, 
  Search, 
  Ban, 
  CheckCircle, 
  Trash2, 
  Eye, 
  LogOut,
  Zap,
  Activity,
  Cpu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage({ onNavigate }) {
  const { userProfile, logout } = useAuth();
  const [adminTab, setAdminTab] = useState('analytics'); // 'analytics' | 'users' | 'moderation' | 'logs'
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Data for Admin Panel Demonstration
  const [usersList, setUsersList] = useState([
    { id: '1', name: 'Alex Rivera', email: 'alex@example.com', role: 'user', status: 'Active', fitnessScore: '88/100', lastLogin: '2 mins ago' },
    { id: '2', name: 'Sarah Jenkins', email: 'sarah@example.com', role: 'user', status: 'Active', fitnessScore: '92/100', lastLogin: '1 hour ago' },
    { id: '3', name: 'Marcus Vance', email: 'marcus@example.com', role: 'user', status: 'Banned', fitnessScore: '45/100', lastLogin: '3 days ago' },
  ]);

  const [flaggedImages, setFlaggedImages] = useState([
    { id: 'img-1', user: 'Marcus Vance', type: 'Front Pose', reason: 'Unclear image resolution', date: 'Aug 8, 2026' },
  ]);

  const handleToggleBan = (userId) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, status: u.status === 'Active' ? 'Banned' : 'Active' };
      }
      return u;
    }));
  };

  const handleDeleteImage = (imgId) => {
    setFlaggedImages(prev => prev.filter(img => img.id !== imgId));
  };

  const handleLogout = async () => {
    if (logout) await logout();
    if (onNavigate) onNavigate('landing');
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex flex-col font-sans selection:bg-brand-neon selection:text-black">
      
      {/* Top Admin Navbar */}
      <nav className="sticky top-0 z-50 bg-[#121215]/85 backdrop-blur-md border-b border-white/10 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer"
          onClick={() => onNavigate && onNavigate('landing')}
        >
          <Zap className="text-red-500 fill-red-500" size={22} />
          <span>PULSE <span className="text-red-500">ADMIN</span></span>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate && onNavigate('landing')}
            className="text-xs font-bold text-gray-300 hover:text-white bg-[#18181C] px-3.5 py-1.5 rounded-full border border-white/10 transition cursor-pointer"
          >
            Home
          </button>
          
          <div className="flex items-center space-x-2 bg-red-500/10 border border-red-500/30 px-3.5 py-1.5 rounded-full">
            <span className="text-xs font-extrabold text-red-400 uppercase tracking-wider">
              Admin Mode: {userProfile?.fullName || 'Superuser'}
            </span>
          </div>

          <button 
            onClick={handleLogout}
            className="text-brand-muted hover:text-red-400 transition cursor-pointer p-2"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      {/* Main Admin Container */}
      <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          <button 
            onClick={() => setAdminTab('analytics')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${adminTab === 'analytics' ? 'bg-red-500 text-black' : 'bg-[#121215] text-brand-muted hover:text-white border border-white/10'}`}
          >
            <BarChart3 size={16} /> Analytics Dashboard
          </button>
          <button 
            onClick={() => setAdminTab('users')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${adminTab === 'users' ? 'bg-red-500 text-black' : 'bg-[#121215] text-brand-muted hover:text-white border border-white/10'}`}
          >
            <Users size={16} /> User Management
          </button>
          <button 
            onClick={() => setAdminTab('moderation')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${adminTab === 'moderation' ? 'bg-red-500 text-black' : 'bg-[#121215] text-brand-muted hover:text-white border border-white/10'}`}
          >
            <ShieldAlert size={16} /> Image & Content Moderation
          </button>
          <button 
            onClick={() => setAdminTab('logs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${adminTab === 'logs' ? 'bg-red-500 text-black' : 'bg-[#121215] text-brand-muted hover:text-white border border-white/10'}`}
          >
            <FileText size={16} /> System & AI Logs
          </button>
        </div>

        {/* TAB 1: ANALYTICS DASHBOARD */}
        {adminTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs font-bold text-brand-muted uppercase">Total Registered Users</p>
                <p className="text-3xl font-black mt-2">1,284</p>
                <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">+12% from last week</span>
              </div>
              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs font-bold text-brand-muted uppercase">Active Users (DAU)</p>
                <p className="text-3xl font-black mt-2">412</p>
                <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-block">+5% daily average</span>
              </div>
              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs font-bold text-brand-muted uppercase">Plan Completion Rate</p>
                <p className="text-3xl font-black mt-2">78.4%</p>
                <span className="text-[10px] text-brand-muted mt-1 inline-block">Based on streak data</span>
              </div>
              <div className="bg-[#121215] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs font-bold text-brand-muted uppercase">Avg. Fitness Score</p>
                <p className="text-3xl font-black mt-2">84.2</p>
                <span className="text-[10px] text-brand-muted mt-1 inline-block">Scale out of 100</span>
              </div>
            </div>

            <div className="bg-[#121215] border border-white/10 p-6 rounded-3xl space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
                <Cpu size={18} /> LLM Token Usage & Cost Overview
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-[#18181C] p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-brand-muted">Total API Calls (Gemini / OpenAI)</p>
                  <p className="text-xl font-bold mt-1">45,920</p>
                </div>
                <div className="bg-[#18181C] p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-brand-muted">Estimated Token Consumption</p>
                  <p className="text-xl font-bold mt-1">14.2M Tokens</p>
                </div>
                <div className="bg-[#18181C] p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-brand-muted">System Error Rate</p>
                  <p className="text-xl font-bold mt-1 text-emerald-400">0.02%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: USER MANAGEMENT */}
        {adminTab === 'users' && (
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-lg font-black uppercase">Platform User Database</h2>
                <p className="text-xs text-brand-muted">Monitor, search, and manage registered athlete accounts.</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search size={16} className="absolute left-3 top-3 text-brand-muted" />
                <input 
                  type="text"
                  placeholder="Search user by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#18181C] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-bold text-brand-muted uppercase">
                    <th className="py-3 px-4">User Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Fitness Score</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Activity</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-white/5 transition">
                      <td className="py-3.5 px-4 font-bold">{user.name}</td>
                      <td className="py-3.5 px-4 text-brand-muted">{user.email}</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-400">{user.fitnessScore}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-brand-muted">{user.lastLogin}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button 
                          onClick={() => handleToggleBan(user.id)}
                          className={`px-3 py-1 rounded-lg font-bold text-[10px] transition cursor-pointer ${user.status === 'Active' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'}`}
                        >
                          {user.status === 'Active' ? 'Deactivate' : 'Restore'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: MODERATION */}
        {adminTab === 'moderation' && (
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 space-y-6">
            <div>
              <h2 className="text-lg font-black uppercase">Content & Image Moderation Queue</h2>
              <p className="text-xs text-brand-muted">Review flagged body progression uploads and chat queries.</p>
            </div>

            <div className="space-y-3">
              {flaggedImages.length > 0 ? (
                flaggedImages.map((item) => (
                  <div key={item.id} className="bg-[#18181C] border border-white/5 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-white">User: {item.user}</p>
                      <p className="text-[10px] text-brand-muted mt-0.5">Category: {item.type} • Flag Reason: {item.reason} • Uploaded: {item.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer">
                        <Eye size={14} /> Review
                      </button>
                      <button 
                        onClick={() => handleDeleteImage(item.id)}
                        className="px-3 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 size={14} /> Delete Content
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-brand-muted text-xs">
                  <CheckCircle size={32} className="mx-auto mb-2 text-emerald-400" />
                  No flagged items pending review. All platform content is clean.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: LOGS */}
        {adminTab === 'logs' && (
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 space-y-4">
            <div>
              <h2 className="text-lg font-black uppercase">System & Error Logs</h2>
              <p className="text-xs text-brand-muted">Real-time event stream from the backend engine.</p>
            </div>

            <div className="bg-[#08080A] border border-white/10 rounded-2xl p-4 font-mono text-[11px] text-brand-muted space-y-2 max-h-96 overflow-y-auto">
              <p className="text-emerald-400">[2026-08-09 02:35:10] INFO: User session initialized for ID: user_8829</p>
              <p className="text-white">[2026-08-09 02:34:55] SUCCESS: Gemini Pro API plan generation completed (Tokens: 1,420)</p>
              <p className="text-amber-400">[2026-08-09 02:30:12] WARN: Rate limit warning triggered for IP 192.168.1.45</p>
              <p className="text-emerald-400">[2026-08-09 02:22:04] INFO: Database backup completed successfully.</p>
            </div>
          </div>
        )}

      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-brand-muted mt-auto">
        PULSE AI Admin Console • Secure Enclave Mode
      </footer>

    </div>
  );
}