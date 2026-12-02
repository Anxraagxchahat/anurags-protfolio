import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  TerminalSquare,
  Sparkles,
  Layers,
} from 'lucide-react';
import SectionShell from './ui/SectionShell';
import { skillCategories } from '../data/skills';
import { VIEWPORT, staggerContainer, fadeUp } from '../lib/motion';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'ai-ml': BrainCircuit,
  'tools-platforms': TerminalSquare,
  'creative-motion': Sparkles,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <SectionShell
      id="skills"
      eyebrow="Technical Stack"
      title="Engineering"
      accent="competencies"
      className="border-t border-border-subtle"
      intro="Structured across core languages, scalable backends, real-time infrastructure, and user interfaces."
    >
      {/* Category Filter Pills */}
      <div role="group" aria-label="Filter technical competencies by domain" className="mb-10 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          aria-pressed={activeTab === 'all'}
          onClick={() => setActiveTab('all')}
          className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            activeTab === 'all'
              ? 'bg-text-primary text-canvas shadow-subtle'
              : 'border border-border-subtle bg-surface text-text-secondary hover:text-text-primary hover:border-border-strong'
          }`}
        >
          All Domains
        </button>

        {skillCategories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || Layers;
          const isActive = activeTab === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-text-primary text-canvas shadow-subtle'
                  : 'border border-border-subtle bg-surface text-text-secondary hover:text-text-primary hover:border-border-strong'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Structured Category Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="show"
          viewport={VIEWPORT}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredCategories.map((category) => {
            const CatIcon = CATEGORY_ICONS[category.id] || Layers;

            return (
              <motion.div
                key={category.id}
                variants={fadeUp}
                className="glass-card flex flex-col rounded-3xl p-6 border border-border-subtle hover:border-border-strong"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between border-b border-border-subtle pb-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface">
                      <CatIcon className="h-4 w-4" style={{ color: 'var(--color-accent-brand)' }} />
                    </span>
                    <h3 className="font-semibold text-sm text-text-primary uppercase tracking-wider font-mono">
                      {category.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-text-muted">
                    {category.skills.length} skills
                  </span>
                </div>

                {/* Skills List */}
                <div className="flex flex-col gap-3 flex-1">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex flex-col rounded-xl border border-transparent p-2.5 transition-colors hover:border-border-subtle hover:bg-surface-hover"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-text-primary group-hover:text-text-primary">
                          {skill.name}
                        </span>
                        <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text-muted">
                          {skill.level}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-text-muted">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}
