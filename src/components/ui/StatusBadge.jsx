import { useTheme } from '../../context/ThemeContext';

export default function StatusBadge({ status, className = '' }) {
  const { isMonochrome } = useTheme();

  const normalizedStatus = (status || 'LIVE').toUpperCase();

  if (isMonochrome) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-primary ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-text-primary" />
        {normalizedStatus}
      </span>
    );
  }

  let colorClasses = 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500';
  let dotClass = 'bg-emerald-500';

  if (normalizedStatus === 'BUILDING') {
    colorClasses = 'border-amber-500/30 bg-amber-500/10 text-amber-500';
    dotClass = 'bg-amber-500';
  } else if (normalizedStatus === 'EXPERIMENT') {
    colorClasses = 'border-sky-500/30 bg-sky-500/10 text-sky-500';
    dotClass = 'bg-sky-500';
  } else if (normalizedStatus === 'ARCHIVED') {
    colorClasses = 'border-zinc-500/30 bg-zinc-500/10 text-zinc-400';
    dotClass = 'bg-zinc-400';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${colorClasses} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass} animate-pulse`} />
      {normalizedStatus}
    </span>
  );
}
