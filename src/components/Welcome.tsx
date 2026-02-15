import { Sparkles, Brain, Shield, TrendingUp, BarChart3, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface WelcomeProps {
  onStart: () => void;
}

export function Welcome({ onStart }: WelcomeProps) {
  const { isDark } = useTheme();

  const features = [
    { icon: <Brain className="w-5 h-5" />, title: 'Smart Analysis', desc: 'Data-driven breakdown of every option with pros, cons, and measurable comparisons', color: 'from-blue-500 to-cyan-500' },
    { icon: <Shield className="w-5 h-5" />, title: 'Risk Scoring', desc: 'Each option scored 0-100 on risk, adjusted to your personal profile', color: 'from-violet-500 to-purple-500' },
    { icon: <TrendingUp className="w-5 h-5" />, title: 'Future Projections', desc: '1, 3, 5, and 10-year forecasts with best, average, and worst case scenarios', color: 'from-emerald-500 to-green-500' },
    { icon: <BarChart3 className="w-5 h-5" />, title: 'Decision Matrix', desc: 'Score-based comparison matrix with weighted priorities', color: 'from-orange-500 to-amber-500' },
    { icon: <Zap className="w-5 h-5" />, title: 'Action Plans', desc: 'Step-by-step recommended paths with milestones and checkpoints', color: 'from-pink-500 to-rose-500' },
    { icon: <Sparkles className="w-5 h-5" />, title: 'Backup Paths', desc: 'Alternative options and when to pivot, so you always have a Plan B', color: 'from-indigo-500 to-blue-500' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto text-center px-4">
      {/* Hero */}
      <div className="mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-medium text-blue-500 mb-6">
          <Sparkles className="w-3.5 h-3.5" /> AI-Powered Life Strategy Engine
        </div>

        <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Make{' '}
          <span className="bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 bg-clip-text text-transparent">
            Smarter
          </span>{' '}
          Life Decisions
        </h1>

        <p className={`text-base sm:text-lg max-w-xl mx-auto leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Stop overthinking. Get data-driven analysis, risk scores, and future projections for your biggest life decisions — career, finance, education, and more.
        </p>

        <button
          onClick={onStart}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-bold rounded-2xl text-base shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all active:scale-95 inline-flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Analyze a Decision
        </button>
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className={`backdrop-blur-xl rounded-2xl border p-4 sm:p-5 text-left transition-all group ${
              isDark 
                ? 'bg-gradient-to-br from-slate-800/70 to-slate-900/70 border-slate-700/40 hover:border-slate-600/50'
                : 'bg-white/80 border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
              {f.icon}
            </div>
            <h3 className={`text-sm font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{f.title}</h3>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-8 sm:mt-12 grid grid-cols-3 gap-4">
        {[
          { value: '8', label: 'Categories' },
          { value: '10yr', label: 'Projections' },
          { value: '100', label: 'Risk Scale' },
        ].map(s => (
          <div key={s.label} className="text-center">
            <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              {s.value}
            </div>
            <div className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
