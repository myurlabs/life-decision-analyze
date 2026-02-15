import { useTheme } from '../context/ThemeContext';

interface RiskMeterProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function RiskMeter({ score, size = 'md', showLabel = true }: RiskMeterProps) {
  const { isDark } = useTheme();

  const getColor = (s: number) => {
    if (s <= 25) return { bg: 'bg-emerald-500', text: 'text-emerald-500', label: 'Low Risk', ring: 'ring-emerald-500/30' };
    if (s <= 50) return { bg: 'bg-amber-500', text: 'text-amber-500', label: 'Moderate', ring: 'ring-amber-500/30' };
    if (s <= 75) return { bg: 'bg-orange-500', text: 'text-orange-500', label: 'High Risk', ring: 'ring-orange-500/30' };
    return { bg: 'bg-red-500', text: 'text-red-500', label: 'Very High', ring: 'ring-red-500/30' };
  };

  const color = getColor(score);
  const dims = size === 'sm' ? 'w-12 h-12' : size === 'md' ? 'w-20 h-20' : 'w-28 h-28';
  const textSize = size === 'sm' ? 'text-xs' : size === 'md' ? 'text-lg' : 'text-2xl';
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${dims} relative`}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle 
            cx="40" cy="40" r="36" fill="none" strokeWidth="6" 
            className={isDark ? 'stroke-slate-700/50' : 'stroke-slate-200'}
          />
          <circle
            cx="40" cy="40" r="36" fill="none" strokeWidth="6"
            stroke="currentColor"
            className={color.text}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center ${textSize} font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {score}
        </div>
      </div>
      {showLabel && (
        <span className={`text-xs font-medium ${color.text}`}>{color.label}</span>
      )}
    </div>
  );
}
