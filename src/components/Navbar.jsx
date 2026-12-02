import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon, Contrast } from 'lucide-react';
import { useTheme, THEMES } from '../context/ThemeContext';
import OpportunityXLogo from './ui/OpportunityXLogo';
import { EASE } from '../lib/motion';

const NAV_LINKS = [
  { label: 'Home', target: '#home', id: 'home' },
  { label: 'About', target: '#about', id: 'about' },
  { label: 'Skills', target: '#skills', id: 'skills' },
  { label: 'Projects', target: '#projects', id: 'projects' },
  { label: 'Exploring', target: '#exploring', id: 'exploring' },
  { label: 'Journey', target: '#journey', id: 'journey' },
  { label: 'Contact', target: '#contact', id: 'contact' },
];

function BrandMark() {
  return (
    <a
      href="#home"
      className="group flex items-center gap-2.5 font-semibold tracking-wide text-text-primary"
      aria-label="Anurag Verma portfolio home"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface p-1 transition-all duration-300 group-hover:border-border-strong group-hover:scale-105 overflow-hidden">
        <OpportunityXLogo variant="icon" className="h-5 w-5" alt="OpportunityX" />
      </div>
      <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
        Anurag<span className="text-text-muted">.Verma</span>
      </span>
    </a>
  );
}

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="flex items-center rounded-full border border-border-subtle bg-surface p-0.5 sm:p-1 shadow-subtle"
      role="radiogroup"
      aria-label="Theme selector"
    >
      <button
        type="button"
        role="radio"
        aria-checked={theme === THEMES.DARK}
        onClick={() => setTheme(THEMES.DARK)}
        title="Dark Mode (Deep Black & OpportunityX Orange)"
        className={`relative flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
          theme === THEMES.DARK
            ? 'bg-surface-elevated text-text-primary shadow-sm'
            : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Moon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span className="sr-only">Dark Mode</span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={theme === THEMES.LIGHT}
        onClick={() => setTheme(THEMES.LIGHT)}
        title="Light Mode (Clean Surface & OpportunityX Orange)"
        className={`relative flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
          theme === THEMES.LIGHT
            ? 'bg-surface-elevated text-text-primary shadow-sm'
            : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Sun className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span className="sr-only">Light Mode</span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={theme === THEMES.MONOCHROMATIC}
        onClick={() => setTheme(THEMES.MONOCHROMATIC)}
        title="Monochromatic Mode (Strict Grayscale & Zero Orange)"
        className={`relative flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
          theme === THEMES.MONOCHROMATIC
            ? 'bg-surface-elevated text-text-primary shadow-sm'
            : 'text-text-muted hover:text-text-primary'
        }`}
      >
        <Contrast className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span className="sr-only">Monochromatic Mode</span>
      </button>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 25;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver to track active sections without forced layout reflow
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    NAV_LINKS.forEach((link) => {
      const targetId = link.target.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE.expo }}
          className={`flex w-full max-w-5xl items-center justify-between rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-all duration-300 ${
            scrolled
              ? 'glass-panel shadow-glass'
              : 'border border-border-subtle/40 bg-surface/50 backdrop-blur-md'
          }`}
        >
          <BrandMark />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.target}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-brand ${
                  active === link.id
                    ? 'text-text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-surface-hover border border-border-subtle"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ThemeSwitcher />

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs font-semibold text-text-primary transition-all duration-200 hover:border-border-strong hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-brand sm:flex"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="flex rounded-full border border-border-subtle bg-surface p-2 text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-brand md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: EASE.expo }}
              className="fixed inset-x-4 top-20 z-40 flex flex-col gap-2 rounded-3xl glass-panel p-6 shadow-glass-xl md:hidden border border-border-strong"
            >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.target}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    active === link.id
                      ? 'bg-surface-hover text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Theme
              </span>
              <ThemeSwitcher />
            </div>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-subtle"
              style={{ background: 'var(--brand-gradient)' }}
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
