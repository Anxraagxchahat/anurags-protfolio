import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Info, Sparkles } from 'lucide-react';
import { GithubIcon } from './ui/Icons';
import SectionShell from './ui/SectionShell';
import StatusBadge from './ui/StatusBadge';
import TechPill from './ui/TechPill';
import ProjectModal from './ProjectModal';
import OpportunityXLogo from './ui/OpportunityXLogo';
import FlagshipMockup from './ui/FlagshipMockup';
import { projects } from '../data/projects';
import { fadeUp } from '../lib/motion';

function FlagshipCard({ project, onOpenModal }) {
  return (
    <motion.div
      variants={fadeUp}
      className="glass-card group relative overflow-hidden rounded-3xl border border-border-subtle p-5 sm:p-7 lg:p-9 transition-all duration-300 hover:border-border-strong hover:shadow-elevated"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Info Column */}
        <div className="flex flex-col items-start justify-between gap-4 lg:col-span-7">
          <div className="space-y-3.5 w-full">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status={project.status} />
              <span className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-text-primary">
                <Sparkles className="h-3 w-3" style={{ color: 'var(--color-accent-brand)' }} />
                <span>Flagship Product</span>
              </span>
              <span className="font-mono text-xs text-text-muted">{project.category}</span>
            </div>

            <div className="flex items-center gap-3">
              {project.isOpportunityX && (
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface p-1.5 shadow-subtle overflow-hidden">
                  <OpportunityXLogo variant="icon" className="h-full w-full" alt={project.name} />
                </div>
              )}
              <h4 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl md:text-4xl">
                {project.name}
              </h4>
            </div>

            <p className="font-mono text-xs text-text-secondary">{project.tagline}</p>

            <p className="text-sm leading-relaxed text-text-secondary max-w-xl">
              {project.description}
            </p>

            {/* Key Features Quick Strip */}
            {project.features && (
              <div className="flex flex-wrap gap-1.5 py-1">
                {project.features.slice(0, 3).map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-border-subtle bg-surface px-2 py-1 font-mono text-[10px] text-text-muted"
                  >
                    {f}
                  </span>
                ))}
              </div>
            )}

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.slice(0, 5).map((tech) => (
                <TechPill key={tech} name={tech} />
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-4 w-full border-t border-border-subtle/50">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow-subtle transition-all duration-200 hover:brightness-105"
                style={{ background: 'var(--brand-gradient)' }}
              >
                <span>Launch Live System</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-xs font-semibold text-text-primary transition-all duration-200 hover:border-border-strong hover:bg-surface-hover cursor-pointer"
            >
              <Info className="h-3.5 w-3.5 text-text-muted" />
              <span>Case Study &amp; Architecture</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub`}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Mock Preview Frame */}
        <div className="lg:col-span-5 flex items-stretch">
          <FlagshipMockup project={project} onOpenModal={onOpenModal} />
        </div>
      </div>
    </motion.div>
  );
}

function StandardProjectCard({ project, onOpenModal }) {
  return (
    <motion.div
      variants={fadeUp}
      className="glass-card flex flex-col justify-between rounded-3xl border border-border-subtle p-5 sm:p-6 transition-all duration-300 hover:border-border-strong hover:shadow-elevated"
    >
      <div className="space-y-4">
        {/* Header Badges */}
        <div className="flex items-center justify-between">
          <StatusBadge status={project.status} />
          <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
            {project.category}
          </span>
        </div>

        {/* Title & Tagline */}
        <div>
          <h4 className="text-xl font-bold tracking-tight text-text-primary">
            {project.name}
          </h4>
          <p className="mt-1 font-mono text-xs text-text-muted">{project.tagline}</p>
        </div>

        {/* Description */}
        <p className="text-xs leading-relaxed text-text-secondary line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechPill key={tech} name={tech} />
          ))}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="flex items-center gap-1.5 text-xs font-semibold text-text-primary transition-colors hover:text-text-secondary cursor-pointer"
        >
          <Info className="h-3.5 w-3.5 text-text-muted" />
          <span>Case Study</span>
        </button>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repo for ${project.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <GithubIcon className="h-3.5 w-3.5" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live site for ${project.name}`}
              className="flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const flagships = projects.filter((p) => p.tier === 'flagship');
  const standardProjects = projects.filter((p) => p.tier !== 'flagship');

  const filteredStandard =
    filter === 'ALL'
      ? standardProjects
      : standardProjects.filter((p) => {
          if (filter === 'LIVE') return p.status === 'LIVE';
          if (filter === 'BUILDING') return p.status === 'BUILDING';
          return true;
        });

  return (
    <SectionShell
      id="projects"
      eyebrow="Portfolio & Systems"
      title="Ventures,"
      accent="products & engines"
      className="border-t border-border-subtle"
      intro="Real, shipped applications and active engineering systems. Not toy sandboxes—software built, deployed, and maintained end-to-end."
    >
      {/* 1. Flagship Showcase Section (4 Flagship Products) */}
      <div className="mb-14 space-y-8">
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--color-accent-brand)' }} />
            <h3 className="font-mono text-xs uppercase tracking-widest font-semibold text-text-muted">
              Core Flagship Ecosystem Products
            </h3>
          </div>
          <span className="font-mono text-xs text-text-muted">{flagships.length} Core Flagships</span>
        </div>

        <div className="space-y-8">
          {flagships.map((project) => (
            <FlagshipCard
              key={project.id}
              project={project}
              onOpenModal={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      {/* 2. Standard Systems & Active Builds Section */}
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-text-muted" />
            <h3 className="font-mono text-xs uppercase tracking-widest font-semibold text-text-muted">
              Additional Systems, Tools &amp; Active Builds
            </h3>
          </div>

          {/* Filter Pills */}
          <div role="group" aria-label="Filter additional projects by status" className="flex items-center gap-2">
            {['ALL', 'LIVE', 'BUILDING'].map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  filter === f
                    ? 'bg-text-primary text-canvas shadow-subtle'
                    : 'border border-border-subtle bg-surface text-text-muted hover:text-text-primary hover:border-border-strong'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStandard.map((project) => (
            <StandardProjectCard
              key={project.id}
              project={project}
              onOpenModal={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Dedicated Project Deep Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
