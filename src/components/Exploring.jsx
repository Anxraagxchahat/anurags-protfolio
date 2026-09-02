import { motion } from 'framer-motion';
import { Compass, Lightbulb, ArrowUpRight } from 'lucide-react';
import SectionShell from './ui/SectionShell';
import { startupIdeas } from '../data/startupIdeas';
import { fadeUp } from '../lib/motion';

export default function Exploring() {
  return (
    <SectionShell
      id="exploring"
      eyebrow="What's Next"
      title="Exploring"
      accent="future systems"
      className="border-t border-border-subtle"
      intro="Concepts and architectures currently in ideation or early prototyping. Communicating future direction without conflating research with shipped products."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {startupIdeas.map((idea) => (
          <motion.div
            key={idea.id}
            variants={fadeUp}
            className="glass-card flex flex-col justify-between rounded-3xl border border-border-subtle p-7 transition-all duration-300 hover:border-border-strong hover:shadow-elevated"
          >
            <div className="space-y-4">
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface">
                  <Compass className="h-4 w-4" style={{ color: 'var(--color-accent-brand)' }} />
                </span>
                <span className="rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                  Status: {idea.status}
                </span>
              </div>

              {/* Title & Concept */}
              <div>
                <h3 className="text-xl font-bold tracking-tight text-text-primary">
                  {idea.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-text-secondary">
                  {idea.concept}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs leading-relaxed text-text-muted">
                {idea.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {idea.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] text-text-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                <span>Roadmap Research</span>
              </span>
              <a
                href="#contact"
                className="flex items-center gap-1 font-semibold text-text-primary hover:underline"
              >
                <span>Discuss Concept</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
