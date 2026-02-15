import { useState } from 'react';
import {
  Briefcase, DollarSign, GraduationCap, MapPin, Heart, Activity,
  Building2, HelpCircle, Plus, X, Sparkles, ChevronDown
} from 'lucide-react';
import type { DecisionFormData, DecisionAnalysis } from '../types';
import { useTheme } from '../context/ThemeContext';

interface DecisionFormProps {
  onSubmit: (data: DecisionFormData) => void;
}

const categories: { value: DecisionAnalysis['category']; label: string; icon: React.ReactNode; color: string }[] = [
  { value: 'career', label: 'Career', icon: <Briefcase className="w-4 h-4" />, color: 'from-blue-500 to-cyan-500' },
  { value: 'finance', label: 'Finance', icon: <DollarSign className="w-4 h-4" />, color: 'from-emerald-500 to-green-500' },
  { value: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" />, color: 'from-violet-500 to-purple-500' },
  { value: 'relocation', label: 'Relocation', icon: <MapPin className="w-4 h-4" />, color: 'from-orange-500 to-amber-500' },
  { value: 'relationship', label: 'Relationship', icon: <Heart className="w-4 h-4" />, color: 'from-pink-500 to-rose-500' },
  { value: 'health', label: 'Health', icon: <Activity className="w-4 h-4" />, color: 'from-teal-500 to-emerald-500' },
  { value: 'business', label: 'Business', icon: <Building2 className="w-4 h-4" />, color: 'from-indigo-500 to-blue-500' },
  { value: 'other', label: 'Other', icon: <HelpCircle className="w-4 h-4" />, color: 'from-slate-500 to-gray-500' },
];

const priorityOptions = [
  'Financial Security', 'Personal Freedom', 'Career Growth', 'Work-Life Balance',
  'Family Time', 'Health & Wellness', 'Learning & Growth', 'Social Impact',
  'Stability', 'Adventure', 'Creativity', 'Prestige',
];

export function DecisionForm({ onSubmit }: DecisionFormProps) {
  const { isDark } = useTheme();
  const [form, setForm] = useState<DecisionFormData>({
    question: '',
    category: 'career',
    context: '',
    options: ['', ''],
    timeline: '',
    budget: '',
    priorities: [],
  });

  const [step, setStep] = useState(0);

  const addOption = () => {
    if (form.options.length < 5) {
      setForm(f => ({ ...f, options: [...f.options, ''] }));
    }
  };

  const removeOption = (idx: number) => {
    if (form.options.length > 2) {
      setForm(f => ({ ...f, options: f.options.filter((_, i) => i !== idx) }));
    }
  };

  const updateOption = (idx: number, val: string) => {
    setForm(f => ({
      ...f,
      options: f.options.map((o, i) => i === idx ? val : o),
    }));
  };

  const togglePriority = (p: string) => {
    setForm(f => ({
      ...f,
      priorities: f.priorities.includes(p)
        ? f.priorities.filter(x => x !== p)
        : f.priorities.length < 4 ? [...f.priorities, p] : f.priorities,
    }));
  };

  const handleSubmit = () => {
    if (!form.question.trim()) return;
    onSubmit(form);
  };

  const canProceed = () => {
    if (step === 0) return form.question.trim().length > 5;
    if (step === 1) return true;
    if (step === 2) return form.options.filter(o => o.trim()).length >= 1;
    return true;
  };

  const cardClass = isDark
    ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border-slate-700/50'
    : 'bg-white/90 backdrop-blur-xl border-slate-200 shadow-xl';

  const inputClass = isDark
    ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-500 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20';

  const textSecondary = isDark ? 'text-slate-300' : 'text-slate-700';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  const steps = [
    // Step 0: Question & Category
    <div key="step0" className="space-y-4">
      <div>
        <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
          What decision are you facing? *
        </label>
        <textarea
          value={form.question}
          onChange={e => setForm(f => ({ ...f, question: e.target.value }))}
          placeholder="e.g., Should I switch to a tech career or stay in my current finance role?"
          className={`w-full rounded-xl px-4 py-3 border focus:outline-none resize-none text-sm sm:text-base ${inputClass}`}
          rows={3}
        />
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>Category</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setForm(f => ({ ...f, category: cat.value }))}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                form.category === cat.value
                  ? `bg-gradient-to-r ${cat.color} text-white border-transparent shadow-lg`
                  : isDark
                    ? 'bg-slate-800/50 text-slate-400 border-slate-600/30 hover:border-slate-500/50'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.icon}
              <span className="truncate">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>,

    // Step 1: Context
    <div key="step1" className="space-y-4">
      <div>
        <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
          Additional Context
        </label>
        <textarea
          value={form.context}
          onChange={e => setForm(f => ({ ...f, context: e.target.value }))}
          placeholder="Share any relevant background: your current situation, constraints, what led you to this decision..."
          className={`w-full rounded-xl px-4 py-3 border focus:outline-none resize-none text-sm ${inputClass}`}
          rows={4}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>Timeline</label>
          <div className="relative">
            <select
              value={form.timeline}
              onChange={e => setForm(f => ({ ...f, timeline: e.target.value }))}
              className={`w-full rounded-xl px-4 py-3 border focus:outline-none appearance-none text-sm ${inputClass}`}
            >
              <option value="">Select timeline</option>
              <option value="1-3 months">1-3 months</option>
              <option value="3-6 months">3-6 months</option>
              <option value="6-12 months">6-12 months</option>
              <option value="1-2 years">1-2 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="No deadline">No specific deadline</option>
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${textMuted}`} />
          </div>
        </div>
        <div>
          <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>Budget / Resources</label>
          <input
            value={form.budget}
            onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
            placeholder="e.g., $10,000 savings"
            className={`w-full rounded-xl px-4 py-3 border focus:outline-none text-sm ${inputClass}`}
          />
        </div>
      </div>
    </div>,

    // Step 2: Options
    <div key="step2" className="space-y-4">
      <div>
        <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
          What options are you considering? (min 1, or leave blank for AI suggestions)
        </label>
        <div className="space-y-2">
          {form.options.map((opt, idx) => (
            <div key={idx} className="flex gap-2">
              <div className={`shrink-0 w-8 h-10 flex items-center justify-center text-sm font-bold ${textMuted}`}>
                {idx + 1}.
              </div>
              <input
                value={opt}
                onChange={e => updateOption(idx, e.target.value)}
                placeholder={`Option ${idx + 1}...`}
                className={`flex-1 rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
              {form.options.length > 2 && (
                <button
                  onClick={() => removeOption(idx)}
                  className={`shrink-0 w-10 h-10 flex items-center justify-center transition-colors ${
                    isDark ? 'text-slate-500 hover:text-red-400' : 'text-slate-400 hover:text-red-500'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        {form.options.length < 5 && (
          <button
            onClick={addOption}
            className="mt-2 flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-400 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add another option
          </button>
        )}
      </div>
    </div>,

    // Step 3: Priorities
    <div key="step3" className="space-y-4">
      <div>
        <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
          What matters most to you? (Select up to 4)
        </label>
        <div className="flex flex-wrap gap-2">
          {priorityOptions.map(p => (
            <button
              key={p}
              onClick={() => togglePriority(p)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                form.priorities.includes(p)
                  ? 'bg-blue-500/20 border-blue-500/50 text-blue-500'
                  : isDark
                    ? 'bg-slate-800/50 border-slate-600/30 text-slate-400 hover:border-slate-500/50'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className={`rounded-2xl border p-4 sm:p-6 ${cardClass}`}>
        {/* Progress */}
        <div className="flex items-center gap-1 mb-6">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="flex-1 flex items-center gap-1">
              <div className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
                i <= step 
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500' 
                  : isDark ? 'bg-slate-700' : 'bg-slate-200'
              }`} />
            </div>
          ))}
        </div>

        <div className="mb-2 flex items-center justify-between">
          <h3 className={`text-xs font-semibold uppercase tracking-wider ${textMuted}`}>
            Step {step + 1} of 4
          </h3>
          <span className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            {['Your Question', 'Context & Details', 'Your Options', 'Your Priorities'][step]}
          </span>
        </div>

        <div className="min-h-[240px]">
          {steps[step]}
        </div>

        {/* Navigation */}
        <div className={`flex items-center justify-between mt-6 pt-4 border-t ${
          isDark ? 'border-slate-700/50' : 'border-slate-200'
        }`}>
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              step === 0
                ? isDark ? 'text-slate-600 cursor-not-allowed' : 'text-slate-300 cursor-not-allowed'
                : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-700/50' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
            disabled={step === 0}
          >
            Back
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(s => Math.min(3, s + 1))}
              disabled={!canProceed()}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                canProceed()
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
                  : isDark ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!form.question.trim()}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                form.question.trim()
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95'
                  : isDark ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Analyze Decision
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
