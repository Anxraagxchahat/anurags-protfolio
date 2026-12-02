import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Zap, Layers, Code, Sparkles, CheckCircle } from 'lucide-react';
import Eyebrow from './ui/Eyebrow';
import MagneticButton from './ui/MagneticButton';
import CountUp from './ui/CountUp';
import { siteConfig } from '../data/siteConfig';
import { socialLinks } from '../data/socialLinks';
import { staggerContainer, fadeUpBlur, scaleIn } from '../lib/motion';
import { useReducedMotion } from '../lib/useReducedMotion';

const STATS = [
  { icon: Layers, label: 'Ventures', end: 2, suffix: '' },
  { icon: Code, label: 'Shipped Systems', end: 10, suffix: '+' },
  { icon: Sparkles, label: 'Core Focus', text: 'Full-Stack AI' },
  { icon: CheckCircle, label: 'Status', text: 'Live' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { reducedMotion } = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reducedMotion ? 1 : 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-start overflow-hidden px-4 sm:px-6 pb-16 pt-20 sm:pt-24 md:pt-24"
    >
      <div className="absolute inset-0 grid-bg-overlay opacity-40 pointer-events-none" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left: Product Builder Positioning */}
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-5 sm:gap-6 text-left lg:col-span-7"
        >
          <motion.div variants={fadeUpBlur} className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Eyebrow animate={false}>{siteConfig.role}</Eyebrow>
            <div className="flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] text-text-secondary">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--color-accent-brand)' }}
              />
              <span>{siteConfig.status.label}</span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUpBlur}
            className="text-4xl xs:text-5xl font-bold leading-[0.95] tracking-tightest sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            <span className="block text-text-primary">ANURAG</span>
            <span className="block" style={{ color: 'var(--color-accent-brand)' }}>
              VERMA
            </span>
          </motion.h1>

          <motion.div variants={fadeUpBlur} className="max-w-xl space-y-3">
            <div className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-text-muted uppercase">
              {siteConfig.motto}
            </div>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-text-secondary md:text-lg">
              BCA Data Science &amp; AI student engineering high-performance web applications,
              real-time microservices, and student career accelerators. Currently scaling{' '}
              <strong className="font-semibold text-text-primary">OpportunityX</strong> and{' '}
              <strong className="font-semibold text-text-primary">Skeddo</strong>.
            </p>
          </motion.div>

          <motion.div variants={fadeUpBlur} className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              href="#projects"
              variant="primary"
              disabled={reducedMotion}
              icon={<Zap className="h-4 w-4" />}
            >
              Explore Shipped Work
            </MagneticButton>
            <MagneticButton
              href="https://opportunityx.co.in"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              disabled={reducedMotion}
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              OpportunityX Live
            </MagneticButton>
          </motion.div>

          {/* Social Developer Links */}
          <motion.div variants={fadeUpBlur} className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-mono uppercase text-text-muted tracking-wider text-[10px]">
              Networks:
            </span>
            {socialLinks.slice(0, 3).map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-text-secondary transition-colors hover:text-text-primary underline decoration-border-strong underline-offset-4"
              >
                {item.name}
              </a>
            ))}
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            variants={fadeUpBlur}
            className="grid w-full grid-cols-2 gap-3 border-t border-border-subtle pt-6 md:grid-cols-4"
          >
            {STATS.map(({ icon: Icon, label, end, suffix, text }) => (
              <div
                key={label}
                className="glass-card flex flex-col justify-between gap-1.5 rounded-2xl p-3.5"
              >
                <div className="flex items-center gap-1.5 text-text-muted">
                  <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--color-accent-brand)' }} />
                  <span className="font-mono text-[10px] uppercase tracking-wider truncate">
                    {label}
                  </span>
                </div>
                <span
                  className={`font-bold tracking-tight text-text-primary font-mono leading-tight ${
                    text && text.length > 6 ? 'text-sm' : 'text-xl'
                  }`}
                >
                  {text ? text : <CountUp end={end} suffix={suffix} />}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Clean Ambient Glow & Portrait Card */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="show"
          className="relative flex items-center justify-center lg:col-span-5"
          style={{ perspective: 1200 }}
        >
          {/* Subtle soft ambient glow behind the card */}
          <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center scale-110" aria-hidden="true">
            <div
              className="h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(circle, var(--color-accent-brand) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Floating Glass Profile Card */}
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="group relative aspect-[3/4] w-[260px] xs:w-[280px] sm:w-[320px] md:w-[340px] max-w-full"
          >
            <div className="glass-panel relative h-full w-full rounded-3xl p-3 shadow-glass-xl border border-border-subtle">
              {/* Badge Overlay */}
              <div className="absolute -top-3 -right-3 z-20 flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[10px] font-bold text-text-primary shadow-subtle">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--color-accent-brand)' }} />
                <span>BUILDER</span>
              </div>

              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-surface">
                <picture className="h-full w-full">
                  <source srcSet="/anurag.webp" type="image/webp" />
                  <img
                    src="/anurag.webp"
                    alt="Anurag Verma Software Engineer"
                    width="400"
                    height="400"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex flex-col rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-md text-white">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Anurag Verma
                  </span>
                  <span className="text-[10px] text-zinc-300 font-mono">
                    Founder of OpportunityX &amp; Skeddo
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-text-muted transition-opacity hover:opacity-100 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
