import { Clock, Trash2, Eye, Target } from 'lucide-react';
import type { DecisionAnalysis } from '../types';
import { RiskMeter } from './RiskMeter';
import { useTheme } from '../context/ThemeContext';

interface HistoryProps {
  analyses: DecisionAnalysis[];
  onView: (analysis: DecisionAnalysis) => void;
  onDelete: (id: string) => void;
}

const categoryColors: Record<string, string> = {
  career: 'from-blue-500 to-cyan-500',
  finance: 'from-emerald-500 to-green-500',
  education: 'from-violet-500 to-purple-500',
  relocation: 'from-orange-500 to-amber-500',
  relationship: 'from-pink-500 to-rose-500',
  health: 'from-teal-500 to-emerald-500',
  business: 'from-indigo-500 to-blue-500',
  other: 'from-slate-500 to-gray-500',
};

export function History({ analyses, onView, onDelete }: HistoryProps) {
  const { isDark } = useTheme();

  const cardClass = isDark
    ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border-slate-700/50'
    : 'bg-white/90 backdrop-blur-xl border-slate-200 shadow-lg';

  const textPrimary = isDark ? 'text-white' : 'text-slate-900';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  if (analyses.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className={`rounded-2xl border p-8 sm:p-12 shadow-2xl text-center ${cardClass}`}>
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
            isDark ? 'bg-slate-700/50' : 'bg-slate-100'
          }`}>
            <Clock className={`w-8 h-8 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
          </div>
          <h3 className={`text-lg font-bold mb-2 ${textPrimary}`}>No Decisions Yet</h3>
          <p className={`text-sm ${textMuted}`}>
            Your analyzed decisions will appear here. Start by creating a new decision analysis!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-lg font-bold flex items-center gap-2 ${textPrimary}`}>
          <Clock className={`w-5 h-5 ${textMuted}`} />
          Decision History
        </h2>
        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          {analyses.length} decision{analyses.length !== 1 ? 's' : ''}
        </span>
      </div>

      {analyses.map(analysis => (
        <div
          key={analysis.id}
          className={`rounded-2xl border p-4 shadow-xl transition-all ${
            isDark
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-slate-700/50 hover:border-slate-600/50'
              : 'bg-white/90 backdrop-blur-xl border-slate-200 hover:border-slate-300 shadow-lg'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className={`shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[analysis.category] || categoryColors.other} flex items-center justify-center`}>
              <Target className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className={`text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${categoryColors[analysis.category] || categoryColors.other} bg-clip-text text-transparent`}>
                    {analysis.category}
                  </span>
                  <h3 className={`text-sm font-semibold mt-0.5 line-clamp-2 ${textPrimary}`}>{analysis.question}</h3>
                </div>
                <div className="shrink-0">
                  <RiskMeter
                    score={analysis.options[analysis.recommendedOption]?.riskScore ?? 50}
                    size="sm"
                    showLabel={false}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {analysis.options.map((opt, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${
                      idx === analysis.recommendedOption
                        ? 'bg-blue-500/20 border-blue-500/30 text-blue-500'
                        : isDark
                          ? 'bg-slate-700/50 border-slate-600/30 text-slate-400'
                          : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}
                  >
                    {opt.name}
                  </span>
                ))}
              </div>

              <div className={`flex items-center justify-between mt-3 pt-2 border-t ${
                isDark ? 'border-slate-700/30' : 'border-slate-200'
              }`}>
                <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  {new Date(analysis.timestamp).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onView(analysis)}
                    className={`p-1.5 rounded-lg transition-all ${
                      isDark
                        ? 'text-slate-400 hover:text-blue-400 hover:bg-blue-500/10'
                        : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                    title="View analysis"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(analysis.id)}
                    className={`p-1.5 rounded-lg transition-all ${
                      isDark
                        ? 'text-slate-400 hover:text-red-400 hover:bg-red-500/10'
                        : 'text-slate-400 hover:text-red-600 hover:bg-red-50'
                    }`}
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
