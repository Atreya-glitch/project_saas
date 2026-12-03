import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PlaceholderView({
  title,
  subtitle,
  highlights = [],
  ctaLabel,
  ctaPath,
}) {
  return (
    <section className="bg-white rounded-lg border border-slate-200 shadow-xs p-6 sm:p-8 max-w-4xl">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-600 max-w-2xl">{subtitle}</p>
      </div>

      {highlights.length > 0 && (
        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="text-lg font-semibold text-slate-900 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-slate-200">
        <Link
          to={ctaPath || '/'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{ctaLabel || 'Return to Dashboard'}</span>
        </Link>
      </div>
    </section>
  );
}
