import { useState } from 'react';
import {
  ChevronDown, ChevronUp, CheckCircle2, XCircle, Target,
  TrendingUp, AlertTriangle, Lightbulb, ListChecks, Shield,
  Star
} from 'lucide-react';
import type { DecisionAnalysis } from '../types';
import { RiskMeter } from './RiskMeter';
import { ProjectionTimeline } from './ProjectionTimeline';
import { useTheme } from '../context/ThemeContext';

interface AnalysisCardProps {
  analysis: DecisionAnalysis;
}

export function AnalysisCard({ analysis }: AnalysisCardProps) {
  const { isDark } = useTheme();
  const [expandedOption, setExpandedOption] = useState<number>(analysis.recommendedOption);
  const [showActionPlan, setShowActionPlan] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [showAssumptions, setShowAssumptions] = useState(false);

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

  const cardClass = isDark
    ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-slate-700/50'
    : 'bg-white/90 backdrop-blur-xl border-slate-200 shadow-lg';

  const subCardClass = isDark
    ? 'bg-slate-700/30 border-slate-600/30'
    : 'bg-slate-50 border-slate-200';

  const textPrimary = isDark ? 'text-white' : 'text-slate-900';
  const textSecondary = isDark ? 'text-slate-300' : 'text-slate-700';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className={`rounded-2xl border p-4 sm:p-6 shadow-2xl ${cardClass}`}>
        <div className="flex items-start gap-3 mb-4">
          <div className={`shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[analysis.category] || categoryColors.other} flex items-center justify-center`}>
            <Target className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className={`text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${categoryColors[analysis.category] || categoryColors.other} bg-clip-text text-transparent`}>
              {analysis.category} Decision Analysis
            </div>
            <h3 className={`text-base sm:text-lg font-bold mt-1 break-words ${textPrimary}`}>{analysis.question}</h3>
          </div>
        </div>

        {/* Summary */}
        <div className={`rounded-xl p-3 sm:p-4 border ${subCardClass}`}>
          <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5 ${textMuted}`}>
            <TrendingUp className="w-3.5 h-3.5" /> Summary
          </h4>
          <p className={`text-sm leading-relaxed ${textSecondary}`}>{analysis.summary}</p>
        </div>

        {/* Inputs */}
        <div className="mt-3 flex flex-wrap gap-2">
          {analysis.inputs.map((input, i) => (
            <span key={i} className={`px-2.5 py-1 rounded-lg text-xs border ${
              isDark ? 'bg-slate-700/50 border-slate-600/30 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}>
              {input}
            </span>
          ))}
        </div>
      </div>

      {/* Options Comparison */}
      <div className={`rounded-2xl border p-4 sm:p-6 shadow-2xl ${cardClass}`}>
        <h3 className={`text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2 ${textSecondary}`}>
          <ListChecks className="w-4 h-4" /> Options Analysis — Risk Matrix
        </h3>

        {/* Risk overview bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {analysis.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => setExpandedOption(expandedOption === idx ? -1 : idx)}
              className={`relative p-3 rounded-xl border transition-all duration-300 text-left ${
                expandedOption === idx
                  ? isDark 
                    ? 'bg-slate-700/50 border-blue-500/50 shadow-lg shadow-blue-500/10'
                    : 'bg-blue-50 border-blue-300 shadow-lg shadow-blue-500/10'
                  : isDark
                    ? 'bg-slate-800/50 border-slate-700/30 hover:border-slate-600/50'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              {idx === analysis.recommendedOption && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                  <Star className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              <div className="flex items-center gap-3">
                <RiskMeter score={opt.riskScore} size="sm" showLabel={false} />
                <div className="min-w-0">
                  <p className={`text-sm font-semibold truncate ${textPrimary}`}>{opt.name}</p>
                  <p className={`text-xs ${textMuted}`}>Risk: {opt.riskScore}/100</p>
                </div>
              </div>
              <div className="mt-2 flex justify-end">
                {expandedOption === idx ? <ChevronUp className={`w-4 h-4 ${textMuted}`} /> : <ChevronDown className={`w-4 h-4 ${textMuted}`} />}
              </div>
            </button>
          ))}
        </div>

        {/* Expanded option details */}
        {expandedOption >= 0 && analysis.options[expandedOption] && (
          <div className={`rounded-xl p-4 border space-y-4 animate-in ${
            isDark ? 'bg-slate-700/20 border-slate-600/30' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <RiskMeter score={analysis.options[expandedOption].riskScore} size="lg" />
              <div className="flex-1 min-w-0">
                <h4 className={`text-lg font-bold flex items-center gap-2 flex-wrap ${textPrimary}`}>
                  {analysis.options[expandedOption].name}
                  {expandedOption === analysis.recommendedOption && (
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-500 text-xs font-bold rounded-full border border-amber-500/30">
                      ★ RECOMMENDED
                    </span>
                  )}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {/* Pros */}
                  <div>
                    <h5 className="text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Pros
                    </h5>
                    <ul className="space-y-1.5">
                      {analysis.options[expandedOption].pros.map((pro, i) => (
                        <li key={i} className={`flex items-start gap-2 text-sm ${textSecondary}`}>
                          <span className="text-emerald-500 mt-0.5 shrink-0">+</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Cons */}
                  <div>
                    <h5 className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Cons
                    </h5>
                    <ul className="space-y-1.5">
                      {analysis.options[expandedOption].cons.map((con, i) => (
                        <li key={i} className={`flex items-start gap-2 text-sm ${textSecondary}`}>
                          <span className="text-red-500 mt-0.5 shrink-0">−</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Projections */}
            <ProjectionTimeline projections={analysis.options[expandedOption].projections} />

            {/* Scenarios */}
            <div className="space-y-2">
              <h4 className={`text-sm font-semibold uppercase tracking-wider flex items-center gap-2 ${textSecondary}`}>
                <AlertTriangle className="w-4 h-4" /> Scenario Analysis
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Best Case', text: analysis.options[expandedOption].scenarios.best, color: 'border-emerald-500/30 bg-emerald-500/5' },
                  { label: 'Average', text: analysis.options[expandedOption].scenarios.average, color: 'border-amber-500/30 bg-amber-500/5' },
                  { label: 'Worst Case', text: analysis.options[expandedOption].scenarios.worst, color: 'border-red-500/30 bg-red-500/5' },
                ].map((s) => (
                  <div key={s.label} className={`rounded-lg p-3 border ${s.color}`}>
                    <div className={`text-xs font-bold mb-1 ${textMuted}`}>{s.label}</div>
                    <p className={`text-xs leading-relaxed ${textMuted}`}>{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Plan */}
      <div className={`rounded-2xl border shadow-2xl overflow-hidden ${cardClass}`}>
        <button
          onClick={() => setShowActionPlan(!showActionPlan)}
          className={`w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors ${
            isDark ? 'hover:bg-slate-700/20' : 'hover:bg-slate-50'
          }`}
        >
          <span className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-wider ${textSecondary}`}>
            <ListChecks className="w-4 h-4 text-blue-500" /> Step-by-Step Action Plan
          </span>
          {showActionPlan ? <ChevronUp className={`w-5 h-5 ${textMuted}`} /> : <ChevronDown className={`w-5 h-5 ${textMuted}`} />}
        </button>
        {showActionPlan && (
          <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-2.5">
            {analysis.actionPlan.map((step, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="shrink-0 w-7 h-7 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-500">
                  {i + 1}
                </div>
                <p className={`text-sm pt-1 ${textSecondary}`}>{step}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Alternatives */}
      <div className={`rounded-2xl border shadow-2xl overflow-hidden ${cardClass}`}>
        <button
          onClick={() => setShowAlternatives(!showAlternatives)}
          className={`w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors ${
            isDark ? 'hover:bg-slate-700/20' : 'hover:bg-slate-50'
          }`}
        >
          <span className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-wider ${textSecondary}`}>
            <Lightbulb className="w-4 h-4 text-amber-500" /> Alternative Paths
          </span>
          {showAlternatives ? <ChevronUp className={`w-5 h-5 ${textMuted}`} /> : <ChevronDown className={`w-5 h-5 ${textMuted}`} />}
        </button>
        {showAlternatives && (
          <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-2">
            {analysis.alternatives.map((alt, i) => (
              <div key={i} className={`flex gap-3 items-start p-3 rounded-lg border ${
                isDark ? 'bg-slate-700/20 border-slate-600/20' : 'bg-amber-50 border-amber-200/50'
              }`}>
                <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <p className={`text-sm ${textSecondary}`}>{alt}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Assumptions */}
      <div className={`rounded-2xl border shadow-2xl overflow-hidden ${cardClass}`}>
        <button
          onClick={() => setShowAssumptions(!showAssumptions)}
          className={`w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors ${
            isDark ? 'hover:bg-slate-700/20' : 'hover:bg-slate-50'
          }`}
        >
          <span className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-wider ${textSecondary}`}>
            <Shield className="w-4 h-4 text-violet-500" /> Key Assumptions
          </span>
          {showAssumptions ? <ChevronUp className={`w-5 h-5 ${textMuted}`} /> : <ChevronDown className={`w-5 h-5 ${textMuted}`} />}
        </button>
        {showAssumptions && (
          <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-1.5">
            {analysis.assumptions.map((a, i) => (
              <div key={i} className={`flex gap-2 items-start text-sm ${textMuted}`}>
                <span className="text-violet-500 shrink-0">⚠</span>
                {a}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
