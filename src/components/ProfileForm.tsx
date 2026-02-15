import { useState } from 'react';
import { User, Save, CheckCircle2 } from 'lucide-react';
import type { UserProfile } from '../types';
import { useTheme } from '../context/ThemeContext';

interface ProfileFormProps {
  profile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
}

const valueOptions = [
  'Financial Security', 'Personal Freedom', 'Family First',
  'Career Ambition', 'Work-Life Balance', 'Adventure & Travel',
  'Health & Wellness', 'Social Impact', 'Creativity',
  'Stability', 'Learning', 'Prestige',
];

export function ProfileForm({ profile, onSave }: ProfileFormProps) {
  const { isDark } = useTheme();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<UserProfile>(profile || {
    name: '',
    age: '',
    education: '',
    skills: '',
    financialSituation: '',
    monthlyIncome: '',
    savings: '',
    location: '',
    familySupport: '',
    values: [],
    constraints: '',
  });

  const toggleValue = (v: string) => {
    setForm(f => ({
      ...f,
      values: f.values.includes(v)
        ? f.values.filter(x => x !== v)
        : f.values.length < 5 ? [...f.values, v] : f.values,
    }));
  };

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const cardClass = isDark
    ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border-slate-700/50'
    : 'bg-white/90 backdrop-blur-xl border-slate-200 shadow-xl';

  const inputClass = isDark
    ? 'bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-500 focus:border-violet-500/50'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-violet-500';

  const textPrimary = isDark ? 'text-white' : 'text-slate-900';
  const textSecondary = isDark ? 'text-slate-300' : 'text-slate-700';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className={`rounded-2xl border p-4 sm:p-6 ${cardClass}`}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`text-lg font-bold ${textPrimary}`}>Your Profile</h2>
            <p className={`text-xs ${textMuted}`}>This info helps personalize your decision analysis</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Name</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="Your name"
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Age</label>
              <input
                value={form.age}
                onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                placeholder="e.g., 28"
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Education Level</label>
            <input
              value={form.education}
              onChange={e => setForm(f => ({ ...f, education: e.target.value }))}
              placeholder="e.g., Bachelor's in Computer Science"
              className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Key Skills</label>
            <input
              value={form.skills}
              onChange={e => setForm(f => ({ ...f, skills: e.target.value }))}
              placeholder="e.g., Python, Data Analysis, Project Management"
              className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Monthly Income</label>
              <input
                value={form.monthlyIncome}
                onChange={e => setForm(f => ({ ...f, monthlyIncome: e.target.value }))}
                placeholder="e.g., $4,000"
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Total Savings</label>
              <input
                value={form.savings}
                onChange={e => setForm(f => ({ ...f, savings: e.target.value }))}
                placeholder="e.g., $25,000"
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Financial Situation</label>
            <select
              value={form.financialSituation}
              onChange={e => setForm(f => ({ ...f, financialSituation: e.target.value }))}
              className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
            >
              <option value="">Select...</option>
              <option value="tight">Tight — living paycheck to paycheck</option>
              <option value="comfortable">Comfortable — bills covered, some savings</option>
              <option value="strong">Strong — solid savings and investments</option>
              <option value="wealthy">Wealthy — significant financial freedom</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Location</label>
              <input
                value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                placeholder="e.g., New York, USA"
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Family Support</label>
              <select
                value={form.familySupport}
                onChange={e => setForm(f => ({ ...f, familySupport: e.target.value }))}
                className={`w-full rounded-xl px-4 py-2.5 border focus:outline-none text-sm ${inputClass}`}
              >
                <option value="">Select...</option>
                <option value="strong">Strong — family fully supportive</option>
                <option value="moderate">Moderate — some support available</option>
                <option value="minimal">Minimal — mostly on my own</option>
                <option value="none">None — no family support</option>
              </select>
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
              Core Values (select up to 5)
            </label>
            <div className="flex flex-wrap gap-2">
              {valueOptions.map(v => (
                <button
                  key={v}
                  onClick={() => toggleValue(v)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    form.values.includes(v)
                      ? 'bg-violet-500/20 border-violet-500/50 text-violet-500'
                      : isDark
                        ? 'bg-slate-800/50 border-slate-600/30 text-slate-400 hover:border-slate-500/50'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1.5 ${textSecondary}`}>Constraints / Limitations</label>
            <textarea
              value={form.constraints}
              onChange={e => setForm(f => ({ ...f, constraints: e.target.value }))}
              placeholder="e.g., Can't relocate, need to support parents, health condition..."
              className={`w-full rounded-xl px-4 py-3 border focus:outline-none resize-none text-sm ${inputClass}`}
              rows={3}
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 active:scale-[0.98]"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Profile Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save Profile
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
