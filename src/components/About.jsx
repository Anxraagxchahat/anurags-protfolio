import { motion } from 'framer-motion';
import { Terminal, Brain, Rocket, HeartHandshake, CheckCircle2 } from 'lucide-react';
import SectionShell from './ui/SectionShell';
import { VIEWPORT, staggerContainer, fadeUp } from '../lib/motion';

const PILLARS = [
  {
    icon: Rocket,
    title: 'What I Build',
    description:
      'Production-grade web platforms, scalable FastAPI microservices, tamper-evident verification systems, and ATS-compliant career tools within the OpportunityX ecosystem.',
  },
  {
    icon: Brain,
    title: 'What I Am Learning',
    description:
      'Pursuing my BCA in Data Science & AI. Diving into multimodal model integrations, vector retrieval engines, real-time WebRTC streams, and defensive system architectures.',
  },
  {
    icon: HeartHandshake,
    title: 'What I Care About',
    description:
      'Leveling the playing field for students worldwide. Breaking through opportunity gatekeeping by giving emerging builders direct access to hackathons, fellowships, and tools.',
  },
  {
    icon: Terminal,
    title: 'How I Ship',
    description:
      'Strict adherence to the build-ship-learn feedback loop. High-velocity engineering, clean component design, zero boilerplate slop, and fast, accessible interfaces.',
  },
];

const HIGHLIGHTS = [
  { label: 'Degree Track', value: 'BCA Data Science & AI' },
  { label: 'Ecosystem', value: 'Founder @ OpportunityX' },
  { label: 'Preferred Stack', value: 'FastAPI + React' },
  { label: 'Core Philosophy', value: 'Ship Real Products' },
];

export default function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="Profile & Philosophy"
      title="The builder behind"
      accent="the ecosystem"
      className="border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Personal Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6 lg:col-span-6"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 border border-border-subtle">
            <h3 className="text-2xl font-bold tracking-tight text-text-primary md:text-3xl leading-snug">
              Bypassing the tutorial loop to build real-world software.
            </h3>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-text-secondary">
              <p>
                When I committed to writing software in late 2025, I avoided endless sandbox
                exercises in favor of building actual products that solve real friction. I saw how
                students and self-taught builders struggled to find legitimate hackathons,
                fellowships, and internships—driving me to engineer{' '}
                <strong className="font-semibold text-text-primary">OpportunityX</strong> from the
                ground up.
              </p>
              <p>
                Currently pursuing my{' '}
                <strong className="font-semibold text-text-primary">
                  BCA in Data Science &amp; AI
                </strong>
                , I balance academic theoretical foundations with daily production deployments. My
                work spans from fast Python microservices and Firestore databases to crisp,
                accessible React frontends.
              </p>
              <p>
                I don’t build portfolio placeholders; I build, ship, iterate, and operate software
                that real people interact with.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border-subtle pt-6">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    {item.label}
                  </span>
                  <span className="mt-1 font-semibold text-sm text-text-primary">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: 4 Pillars of Work */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid grid-cols-1 gap-4 lg:col-span-6 sm:grid-cols-2"
        >
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="glass-card group flex flex-col justify-between rounded-2xl p-5 sm:p-6 border border-border-subtle hover:border-border-strong"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface mb-4">
                  <Icon className="h-5 w-5" style={{ color: 'var(--color-accent-brand)' }} />
                </div>
                <h3 className="text-base font-semibold text-text-primary tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Active Commitment</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionShell>
  );
}
