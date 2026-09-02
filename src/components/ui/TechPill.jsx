export default function TechPill({ name, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary ${className}`}
    >
      {name}
    </span>
  );
}
