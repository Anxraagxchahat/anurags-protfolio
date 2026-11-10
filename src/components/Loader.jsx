import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import OpportunityXLogo from './ui/OpportunityXLogo';
import { EASE } from '../lib/motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isBot =
      typeof navigator !== 'undefined' &&
      /bot|googlebot|crawler|spider|robot|crawling|lighthouse|chrome-lighthouse/i.test(navigator.userAgent);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyShown = sessionStorage.getItem('ox_loader_shown');

    if (reduced || isBot || alreadyShown) {
      onComplete();
      return;
    }

    try {
      sessionStorage.setItem('ox_loader_shown', '1');
    } catch {
      // Ignore in private/sandboxed modes
    }

    let value = 0;
    const timer = setInterval(() => {
      value += Math.random() * 30 + 20;
      setProgress(Math.min(value, 100));
      if (value >= 100) clearInterval(timer);
    }, 60);

    const done = setTimeout(onComplete, 600);
    return () => {
      clearInterval(timer);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: EASE.expo } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-canvas text-text-primary"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE.expo }}
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-strong bg-surface p-2 shadow-subtle mb-6 overflow-hidden"
      >
        <OpportunityXLogo variant="icon" className="h-full w-full" alt="OpportunityX" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-xl font-bold tracking-tight md:text-2xl font-mono uppercase"
      >
        ANURAG VERMA
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-6 w-48 md:w-60"
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted">
          <span>Booting</span>
          <span>{String(Math.round(progress)).padStart(3, '0')}%</span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border-subtle">
          <motion.div
            className="h-full rounded-full"
            style={{ width: `${progress}%`, background: 'var(--brand-gradient)' }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
