import { useState, useEffect } from 'react';
import {
  Brain, Plus, Clock, User, Menu, X, ChevronLeft, Sparkles, Sun, Moon, LogOut
} from 'lucide-react';
import type { AppView, DecisionAnalysis, DecisionFormData, UserProfile } from './types';
import { analyzeDecision } from './engine';
import { Welcome } from './components/Welcome';
import { DecisionForm } from './components/DecisionForm';
import { AnalysisCard } from './components/AnalysisCard';
import { ProfileForm } from './components/ProfileForm';
import { History } from './components/History';
import { useTheme } from './context/ThemeContext';
import { useAuth } from './context/AuthContext';
import AuthPage from './components/AuthPage';

// Helper to get user-specific storage key
function getUserKey(userId: string, key: string): string {
  return `ls_${userId}_${key}`;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return fallback;
}

export function App() {
  const { toggleTheme, isDark } = useTheme();
  const { user, isLoading, logout } = useAuth();
  
  const [view, setView] = useState<AppView>('chat');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [analyses, setAnalyses] = useState<DecisionAnalysis[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<DecisionAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Load user-specific data when user changes
  useEffect(() => {
    if (user) {
      const profileKey = getUserKey(user.id, 'profile');
      const analysesKey = getUserKey(user.id, 'analyses');
      
      setProfile(loadFromStorage(profileKey, null));
      setAnalyses(loadFromStorage(analysesKey, []));
      setCurrentAnalysis(null);
      setView('chat');
    } else {
      setProfile(null);
      setAnalyses([]);
      setCurrentAnalysis(null);
    }
  }, [user]);

  // Save profile to user-specific storage
  useEffect(() => {
    if (user && profile !== null) {
      const key = getUserKey(user.id, 'profile');
      localStorage.setItem(key, JSON.stringify(profile));
    }
  }, [profile, user]);

  // Save analyses to user-specific storage
  useEffect(() => {
    if (user) {
      const key = getUserKey(user.id, 'analyses');
      localStorage.setItem(key, JSON.stringify(analyses));
    }
  }, [analyses, user]);

  // Show loading state
  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth page if not logged in
  if (!user) {
    return <AuthPage />;
  }

  const handleNewDecision = () => {
    setCurrentAnalysis(null);
    setView('new-decision');
    setMobileMenuOpen(false);
  };

  const handleSubmitDecision = (formData: DecisionFormData) => {
    setIsAnalyzing(true);

    // Simulate analysis processing
    setTimeout(() => {
      const analysis = analyzeDecision(formData, profile);
      setAnalyses(prev => [analysis, ...prev]);
      setCurrentAnalysis(analysis);
      setView('chat');
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleViewAnalysis = (analysis: DecisionAnalysis) => {
    setCurrentAnalysis(analysis);
    setView('chat');
    setMobileMenuOpen(false);
  };

  const handleDeleteAnalysis = (id: string) => {
    setAnalyses(prev => prev.filter(a => a.id !== id));
    if (currentAnalysis?.id === id) {
      setCurrentAnalysis(null);
    }
  };

  const handleSaveProfile = (p: UserProfile) => {
    setProfile(p);
  };

  const handleLogout = () => {
    logout();
    setShowLogoutConfirm(false);
  };

  const navItems = [
    { id: 'new-decision' as AppView, label: 'New Decision', icon: <Plus className="w-4 h-4" />, action: handleNewDecision, accent: true },
    { id: 'chat' as AppView, label: 'Dashboard', icon: <Brain className="w-4 h-4" />, action: () => { setView('chat'); setMobileMenuOpen(false); } },
    { id: 'history' as AppView, label: 'History', icon: <Clock className="w-4 h-4" />, action: () => { setView('history'); setMobileMenuOpen(false); }, badge: analyses.length || undefined },
    { id: 'profile' as AppView, label: 'Profile', icon: <User className="w-4 h-4" />, action: () => { setView('profile'); setMobileMenuOpen(false); } },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900'
    }`}>
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'}`} />
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-violet-500/5' : 'bg-violet-500/10'}`} />
        <div className={`absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 ${isDark ? 'bg-indigo-500/3' : 'bg-indigo-500/8'}`} />
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className={`rounded-2xl border p-6 max-w-sm w-full shadow-2xl ${
            isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
          }`}>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Logout Confirmation
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Are you sure you want to logout? Your data will be saved and you can login again anytime.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                    isDark 
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 py-3 rounded-xl font-medium bg-red-500 text-white hover:bg-red-600 transition-all"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
        isDark 
          ? 'bg-slate-950/80 border-slate-800/50'
          : 'bg-white/80 border-slate-200/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <button
              onClick={() => { setView('chat'); setCurrentAnalysis(null); }}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
                <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className={`text-sm font-bold leading-none ${isDark ? 'text-white' : 'text-slate-900'}`}>Life Strategist</h1>
                <p className={`text-[10px] leading-none mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>AI Decision Engine</p>
              </div>
            </button>

            {/* User Info - Desktop */}
            <div className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full ${
              isDark ? 'bg-slate-800/50' : 'bg-slate-100'
            }`}>
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {user.name}
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all relative ${
                    item.accent
                      ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40'
                      : view === item.id
                        ? isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'
                        : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.icon}
                  {item.label}
                  {item.badge && (
                    <span className={`ml-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                      isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-300 text-slate-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`ml-2 p-2.5 rounded-xl transition-all ${
                  isDark 
                    ? 'bg-slate-800 text-amber-400 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Logout Button */}
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className={`ml-1 p-2.5 rounded-xl transition-all ${
                  isDark 
                    ? 'bg-slate-800 text-red-400 hover:bg-red-900/50'
                    : 'bg-slate-100 text-red-500 hover:bg-red-50'
                }`}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </nav>

            {/* Mobile buttons */}
            <div className="md:hidden flex items-center gap-1">
              {/* User Avatar Mobile */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>

              {/* Theme Toggle Mobile */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-xl transition-all ${
                  isDark 
                    ? 'text-amber-400 hover:bg-slate-800/50'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-xl transition-all ${
                  isDark 
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden backdrop-blur-xl border-b px-4 pb-4 space-y-1 ${
            isDark 
              ? 'bg-slate-900/95 border-slate-800/50'
              : 'bg-white/95 border-slate-200'
          }`}>
            {/* User Info */}
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 ${
              isDark ? 'bg-slate-800/50' : 'bg-slate-100'
            }`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{user.name}</p>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{user.email}</p>
              </div>
            </div>

            {navItems.map(item => (
              <button
                key={item.id}
                onClick={item.action}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  item.accent
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white'
                    : view === item.id
                      ? isDark ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-900'
                      : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                {item.label}
                {item.badge && (
                  <span className={`ml-auto w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center ${
                    isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-300 text-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            {/* Logout Button */}
            <button
              onClick={() => { setMobileMenuOpen(false); setShowLogoutConfirm(true); }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isDark 
                  ? 'text-red-400 hover:bg-red-900/30'
                  : 'text-red-500 hover:bg-red-50'
              }`}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 min-h-[calc(100vh-4rem)]">
        {/* Analyzing overlay */}
        {isAnalyzing && (
          <div className={`fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center ${
            isDark ? 'bg-slate-950/80' : 'bg-white/80'
          }`}>
            <div className={`rounded-2xl border p-8 text-center max-w-sm mx-4 shadow-2xl ${
              isDark 
                ? 'bg-slate-900 border-slate-700/50'
                : 'bg-white border-slate-200'
            }`}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Analyzing Your Decision</h3>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Evaluating options, calculating risk scores, and projecting future outcomes...
              </p>
              <div className={`mt-4 w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full animate-progress" />
              </div>
            </div>
          </div>
        )}

        {/* View rendering */}
        {view === 'chat' && !currentAnalysis && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <Welcome onStart={handleNewDecision} />
          </div>
        )}

        {view === 'chat' && currentAnalysis && (
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => { setCurrentAnalysis(null); }}
              className={`flex items-center gap-1.5 text-sm mb-4 transition-colors ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <AnalysisCard analysis={currentAnalysis} />
          </div>
        )}

        {view === 'new-decision' && (
          <div>
            <button
              onClick={() => { setView('chat'); setMobileMenuOpen(false); }}
              className={`flex items-center gap-1.5 text-sm mb-4 transition-colors max-w-2xl mx-auto ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <DecisionForm onSubmit={handleSubmitDecision} />
          </div>
        )}

        {view === 'profile' && (
          <ProfileForm profile={profile} onSave={handleSaveProfile} />
        )}

        {view === 'history' && (
          <History
            analyses={analyses}
            onView={handleViewAnalysis}
            onDelete={handleDeleteAnalysis}
          />
        )}
      </main>

      {/* Mobile bottom nav */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl border-t px-2 pb-[env(safe-area-inset-bottom)] ${
        isDark 
          ? 'bg-slate-950/90 border-slate-800/50'
          : 'bg-white/90 border-slate-200'
      }`}>
        <div className="flex items-center justify-around h-16">
          {[
            { id: 'chat' as AppView, label: 'Home', icon: <Brain className="w-5 h-5" />, action: () => { setView('chat'); } },
            { id: 'new-decision' as AppView, label: 'New', icon: <Plus className="w-5 h-5" />, action: handleNewDecision, accent: true },
            { id: 'history' as AppView, label: 'History', icon: <Clock className="w-5 h-5" />, action: () => setView('history'), badge: analyses.length || undefined },
            { id: 'profile' as AppView, label: 'Profile', icon: <User className="w-5 h-5" />, action: () => setView('profile') },
          ].map(item => (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all relative ${
                item.accent
                  ? 'text-white'
                  : view === item.id
                    ? 'text-blue-500'
                    : isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {item.accent ? (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30 -mt-3">
                  {item.icon}
                </div>
              ) : (
                <div className="relative">
                  {item.icon}
                  {item.badge && (
                    <span className="absolute -top-1.5 -right-2.5 w-4 h-4 rounded-full bg-blue-500 text-[8px] font-bold flex items-center justify-center text-white">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Spacer for mobile bottom nav */}
      <div className="md:hidden h-20" />
    </div>
  );
}
