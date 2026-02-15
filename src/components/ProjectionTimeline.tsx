import { Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ProjectionTimelineProps {
  projections: {
    year1: string;
    year3: string;
    year5: string;
    year10: string;
  };
}

export function ProjectionTimeline({ projections }: ProjectionTimelineProps) {
  const { isDark } = useTheme();

  const items = [
    { year: '1 Year', text: projections.year1, color: 'from-blue-500 to-blue-600' },
    { year: '3 Years', text: projections.year3, color: 'from-violet-500 to-violet-600' },
    { year: '5 Years', text: projections.year5, color: 'from-indigo-500 to-indigo-600' },
    { year: '10 Years', text: projections.year10, color: 'from-purple-500 to-purple-600' },
  ];

  const textSecondary = isDark ? 'text-slate-300' : 'text-slate-600';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="space-y-3">
      <h4 className={`text-sm font-semibold uppercase tracking-wider flex items-center gap-2 ${textSecondary}`}>
        <Calendar className="w-4 h-4" />
        Future Projections
      </h4>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.year} className="flex gap-3 items-start">
            <div className={`shrink-0 px-2.5 py-1 rounded-md bg-gradient-to-r ${item.color} text-white text-xs font-bold min-w-[72px] text-center`}>
              {item.year}
            </div>
            <p className={`text-sm leading-relaxed ${textMuted}`}>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
