import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionShell from './ui/SectionShell';
import { journeyMilestones } from '../data/journey';
import { VIEWPORT, EASE } from '../lib/motion';

function MilestoneNode({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, ease: EASE.expo, delay: (index % 3) * 0.05 }}
      className="relative flex gap-3 sm:gap-6 pb-10 sm:pb-12 last:pb-0"
    >
      {/* Node Dot / Icon */}
      <div className="relative z-10 flex-shrink-0">
        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border-strong bg-surface shadow-subtle">
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full" style={{ backgroundColor: 'var(--color-accent-brand)' }} />
        </div>
      </div>

      {/* Card Body */}
      <div className="glass-card -mt-1 flex-1 rounded-2xl border border-border-subtle p-4 sm:p-6 transition-all duration-200 hover:border-border-strong hover:shadow-elevated">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <span className="font-mono text-xs font-bold text-text-primary">
            {item.year}
          </span>
          <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
            {item.tag}
          </span>
        </div>

        <h3 className="mt-3 text-base font-bold tracking-tight text-text-primary">
          {item.title}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-text-secondary">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Journey() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 80%', 'end 80%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <SectionShell
      id="journey"
      eyebrow="Milestones & Growth"
      title="The chronological"
      accent="trajectory"
      className="border-t border-border-subtle"
      intro="From first lines of code to architecting multi-subdomain ecosystems and pursuing BCA in Data Science & AI."
    >
      <div ref={trackRef} className="relative mx-auto max-w-3xl pl-2">
        {/* Background Vertical Spine */}
        <div className="absolute bottom-4 left-[20px] top-4 w-[2px] rounded-full bg-border-subtle" />

        {/* Dynamic Scrubbing Line */}
        <motion.div
          className="absolute left-[20px] top-4 w-[2px] origin-top rounded-full"
          style={{
            backgroundColor: 'var(--color-accent-brand)',
            height: 'calc(100% - 32px)',
            scaleY,
          }}
        />

        <div className="flex flex-col">
          {journeyMilestones.map((item, i) => (
            <MilestoneNode key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
