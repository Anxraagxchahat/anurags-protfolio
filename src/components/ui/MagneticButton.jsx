import { motion } from 'framer-motion';
import { useMagnetic } from '../../lib/useMagnetic';

export default function MagneticButton({
  children,
  href,
  variant = 'primary',
  disabled = false,
  className = '',
  icon = null,
  ...rest
}) {
  const magnet = useMagnetic({ strength: 0.35, disabled });

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-250 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas cursor-pointer select-none';

  const variants = {
    primary:
      'text-white shadow-subtle hover:shadow-elevated hover:brightness-105 active:scale-[0.98]',
    secondary:
      'border border-border-subtle bg-surface text-text-primary hover:bg-surface-hover hover:border-border-strong active:scale-[0.98]',
    outline:
      'border border-border-strong text-text-secondary hover:text-text-primary hover:border-text-primary active:scale-[0.98]',
  };

  const content = (
    <>
      {variant === 'primary' && (
        <>
          <span
            className="absolute inset-0 rounded-full"
            style={{ background: 'var(--brand-gradient)' }}
          />
          <span className="absolute inset-0 rounded-full overflow-hidden">
            <span className="absolute inset-y-0 -left-1/2 w-1/2 bg-white/20 blur-sm -skew-x-12 -translate-x-full transition-transform duration-700 group-hover:translate-x-[300%]" />
          </span>
        </>
      )}
      <span className="relative z-10 flex items-center gap-2 font-medium">
        {children}
        {icon}
      </span>
    </>
  );

  const cls = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        style={disabled ? undefined : magnet.style}
        {...(disabled ? {} : magnet.bind)}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={cls}
      style={disabled ? undefined : magnet.style}
      {...(disabled ? {} : magnet.bind)}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
