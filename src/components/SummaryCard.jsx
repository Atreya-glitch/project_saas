import {
  IndianRupee,
  Users,
  Clock,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

const cardIconMap = {
  sales: IndianRupee,
  users: Users,
  pending: Clock,
};

export default function SummaryCard({
  title,
  value,
  changePercent,
  isPositive,
  periodLabel,
  iconKey,
}) {
  const CardIcon = cardIconMap[iconKey] || IndianRupee;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <article className="bg-white rounded-lg border border-slate-200 shadow-xs p-5 transition-colors hover:border-slate-300">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-slate-600 truncate">{title}</h2>
        <div className="w-9 h-9 rounded-lg bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0">
          <CardIcon className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>

      <p className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
        {value}
      </p>

      <div className="mt-2 flex items-center gap-1.5 text-xs">
        <span
          className={`inline-flex items-center gap-1 font-medium tabular-nums ${
            isPositive ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          <TrendIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{changePercent}</span>
        </span>
        {periodLabel && (
          <span className="text-slate-500">{periodLabel}</span>
        )}
      </div>
    </article>
  );
}
