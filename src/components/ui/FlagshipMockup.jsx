import {
  Search,
  Radio,
  Clock,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Layers,
  ArrowRight,
  Lock,
  Sparkles,
} from 'lucide-react';
import OpportunityXLogo from './OpportunityXLogo';

export default function FlagshipMockup({ project, onOpenModal }) {
  const isRadar = project.id === 'opportunityx-radar';
  const isCore = project.id === 'opportunityx';
  const isResume = project.id === 'opportunityx-resume';
  const isVerify = project.id === 'opportunityx-verification';
  const isSkeddo = project.id === 'skeddo';

  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-border-strong bg-canvas shadow-elevated transition-all duration-300 hover:border-text-primary/20">
      {/* Top Browser URL Bar */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-surface/70 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        </div>

        {/* URL Pill */}
        <div className="flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas px-3 py-1 font-mono text-[10px] text-text-secondary">
          <Lock className="h-2.5 w-2.5 text-emerald-500" />
          <span>{project.mockupUrl || project.slug}</span>
        </div>

        {/* Top Right Live Pill */}
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ backgroundColor: 'var(--color-accent-brand)' }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--color-accent-brand)' }}
            />
          </span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-text-muted">
            LIVE
          </span>
        </div>
      </div>

      {/* Main Interactive Screen Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* =======================================================
            1. OPPORTUNITYX RADAR: Live Opportunity Feed Mockup
        ======================================================== */}
        {isRadar && (
          <div className="flex flex-1 flex-col gap-3">
            {/* Header / Search Strip */}
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-2">
                <OpportunityXLogo variant="icon" className="h-5 w-5" alt="OpportunityX Radar" />
                <span className="font-mono text-xs font-bold tracking-tight text-text-primary">
                  Radar Feed
                </span>
              </div>
              <div className="flex items-center gap-1 rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-[10px] text-text-muted font-mono">
                <Search className="h-3 w-3" />
                <span className="hidden sm:inline">Filter 4,800+ tracks...</span>
                <span className="sm:hidden">Search...</span>
              </div>
            </div>

            {/* Filter Tags */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 scrollbar-none font-mono text-[9px]">
              <span className="rounded-full bg-text-primary px-2.5 py-0.5 text-canvas font-semibold">
                ALL (4.8k)
              </span>
              <span className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 text-text-secondary">
                AI / ML
              </span>
              <span className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 text-text-secondary">
                Web3
              </span>
              <span className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 text-text-secondary">
                Grants
              </span>
            </div>

            {/* Live Feed Event Rows */}
            <div className="flex flex-1 flex-col gap-2">
              {/* Event 1 */}
              <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface/60 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 font-mono text-[10px] font-bold">
                    ETH
                  </div>
                  <div className="truncate">
                    <div className="truncate text-xs font-bold text-text-primary">
                      ETHGlobal AI Agentic Hackathon
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[9px] text-text-muted">
                      <span>Global Online</span>
                      <span>•</span>
                      <span className="text-emerald-500 font-semibold">$50,000 Pool</span>
                    </div>
                  </div>
                </div>
                <span className="flex-shrink-0 flex items-center gap-1 rounded-md border border-red-500/30 bg-red-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-red-500">
                  <Clock className="h-2.5 w-2.5" />
                  <span>18h left</span>
                </span>
              </div>

              {/* Event 2 */}
              <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface/60 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 font-mono text-[10px] font-bold">
                    GSoC
                  </div>
                  <div className="truncate">
                    <div className="truncate text-xs font-bold text-text-primary">
                      Google Summer of Code '26
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[9px] text-text-muted">
                      <span>Open Source</span>
                      <span>•</span>
                      <span className="text-text-secondary">Mentored Fellowship</span>
                    </div>
                  </div>
                </div>
                <span className="flex-shrink-0 flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-amber-500">
                  <Clock className="h-2.5 w-2.5" />
                  <span>4d left</span>
                </span>
              </div>

              {/* Event 3 */}
              <div className="hidden sm:flex items-center justify-between rounded-xl border border-border-subtle bg-surface/60 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 font-mono text-[10px] font-bold">
                    OAI
                  </div>
                  <div className="truncate">
                    <div className="truncate text-xs font-bold text-text-primary">
                      OpenAI Scholars Research Grant
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[9px] text-text-muted">
                      <span>Deep Learning</span>
                      <span>•</span>
                      <span className="text-emerald-500 font-semibold">$10,000 / mo</span>
                    </div>
                  </div>
                </div>
                <span className="flex-shrink-0 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-500">
                  Active
                </span>
              </div>
            </div>
          </div>
        )}

        {/* =======================================================
            2. OPPORTUNITYX CORE: Parent Career OS Hub Mockup
        ======================================================== */}
        {isCore && (
          <div className="flex flex-1 flex-col gap-3">
            {/* Header Brand Bar */}
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-2.5">
                <OpportunityXLogo variant="icon" className="h-5 w-5" alt="OpportunityX Core" />
                <span className="font-mono text-xs font-bold text-text-primary">
                  Ecosystem Career OS
                </span>
              </div>
              <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[9px] text-emerald-500 font-bold">
                99.9% UPTIME
              </span>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-border-subtle bg-surface/70 p-2 text-center">
                <div className="font-mono text-base font-bold text-text-primary">10k+</div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                  Builders
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface/70 p-2 text-center">
                <div className="font-mono text-base font-bold text-text-primary">4</div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                  Engines
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface/70 p-2 text-center">
                <div className="font-mono text-base font-bold text-text-primary">&lt;10ms</div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                  Latency
                </div>
              </div>
            </div>

            {/* Ecosystem Connected Engines Grid */}
            <div className="grid grid-cols-2 gap-2 flex-1">
              <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/50 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <Radio className="h-3.5 w-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                  <span>Radar Engine</span>
                </div>
                <span className="font-mono text-[9px] text-text-muted">
                  Opportunity Discovery
                </span>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/50 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <FileText className="h-3.5 w-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                  <span>Resume Studio</span>
                </div>
                <span className="font-mono text-[9px] text-text-muted">ATS Architect</span>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/50 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                  <span>Verify Engine</span>
                </div>
                <span className="font-mono text-[9px] text-text-muted">Cryptographic Proof</span>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/50 p-2.5 transition-colors hover:border-border-strong hover:bg-surface">
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                  <span>Tracks &amp; Cohorts</span>
                </div>
                <span className="font-mono text-[9px] text-text-muted">Student Community</span>
              </div>
            </div>
          </div>
        )}

        {/* =======================================================
            3. OPPORTUNITYX RESUME: ATS Architect Studio Mockup
        ======================================================== */}
        {isResume && (
          <div className="flex flex-1 flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-2">
                <OpportunityXLogo variant="icon" className="h-5 w-5" alt="Resume Builder" />
                <span className="font-mono text-xs font-bold text-text-primary">
                  ATS Resume Studio
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-500">
                <CheckCircle2 className="h-2.5 w-2.5" />
                <span>100% FREE</span>
              </span>
            </div>

            {/* Split Screen ATS Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
              {/* Left Score Widget */}
              <div className="sm:col-span-5 flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/60 p-3">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                    ATS Score
                  </div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-bold text-emerald-500">98</span>
                    <span className="font-mono text-xs text-text-muted">/100</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-border-subtle">
                    <div className="h-full w-[98%] bg-emerald-500 rounded-full" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-border-subtle/60 font-mono text-[9px]">
                  <div className="flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0" />
                    <span>Single-column format</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0" />
                    <span>Action verbs optimized</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0" />
                    <span>Instant A4 export</span>
                  </div>
                </div>
              </div>

              {/* Right Mini A4 Sheet Preview */}
              <div className="sm:col-span-7 flex flex-col rounded-xl border border-border-subtle bg-surface p-3 shadow-subtle">
                <div className="border-b border-border-subtle pb-1.5 text-center">
                  <div className="text-[11px] font-bold text-text-primary tracking-wider uppercase">
                    ANURAG VERMA
                  </div>
                  <div className="font-mono text-[8px] text-text-muted">
                    Full Stack &amp; AI Engineer • anurag@opportunityx.co.in
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div>
                    <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-text-secondary border-b border-border-subtle/50 pb-0.5">
                      EXPERIENCE
                    </div>
                    <div className="pt-1 font-mono text-[8px] text-text-muted">
                      <span className="font-bold text-text-primary">Founder &amp; Lead Builder</span> · OpportunityX
                      <div className="text-[7.5px] text-text-muted pl-1">
                        • Engineered high-performance career OS reaching 10,000+ students.
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-text-secondary border-b border-border-subtle/50 pb-0.5">
                      SKILLS
                    </div>
                    <div className="pt-1 font-mono text-[7.5px] text-text-muted">
                      React, TypeScript, FastAPI, Python, PyTorch, Tailwind CSS, Docker
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =======================================================
            4. OPPORTUNITYX VERIFICATION: Cryptographic Portal Mockup
        ======================================================== */}
        {isVerify && (
          <div className="flex flex-1 flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-2">
                <OpportunityXLogo variant="icon" className="h-5 w-5" alt="Verification Engine" />
                <span className="font-mono text-xs font-bold text-text-primary">
                  Credential Verification
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-500">
                <Lock className="h-2.5 w-2.5" />
                <span>ECDSA-256</span>
              </span>
            </div>

            {/* Certificate Verification Shield Box */}
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 sm:p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-text-primary">
                        Cryptographically Validated
                      </span>
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    </div>
                    <div className="font-mono text-[10px] text-text-muted">
                      Public Tamper-Evident Ledger
                    </div>
                  </div>
                </div>
                <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[8px] text-text-secondary">
                  PASS
                </span>
              </div>

              {/* Cryptographic Metadata Table */}
              <div className="space-y-1.5 rounded-lg border border-border-subtle bg-surface/70 p-2.5 font-mono text-[9px] mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Credential ID:</span>
                  <span className="font-semibold text-text-primary">OX-2026-8849-VERIFIED</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Digital Signature:</span>
                  <span className="font-semibold text-emerald-500">0x7f8a...3b9c (Valid)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Authority:</span>
                  <span className="text-text-secondary">OpportunityX Ecosystem</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Integrity:</span>
                  <span className="text-emerald-500 font-semibold">100% Tamper-Proof</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =======================================================
            5. SKEDDO: Student Attendance & Timetable Dashboard Mockup
        ======================================================== */}
        {isSkeddo && (
          <div className="flex flex-1 flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <div className="flex items-center gap-2">
                <img
                  src="/brand/icon/dark/opportunityx-icon-dark-96.webp"
                  alt="Skeddo Attendance Dashboard"
                  width="20"
                  height="20"
                  className="h-5 w-5 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <span className="font-mono text-xs font-bold text-text-primary">
                  Skeddo Attendance Dashboard
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-cyan-500">
                <CheckCircle2 className="h-2.5 w-2.5" />
                <span>88% SAFE</span>
              </span>
            </div>

            {/* Split Screen Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 items-stretch">
              {/* Attendance Margin Meter */}
              <div className="sm:col-span-5 flex flex-col justify-between rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                    Overall Margin
                  </div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-bold text-cyan-500">88.4%</span>
                    <span className="font-mono text-[10px] text-text-muted">(&gt; 75% req)</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-border-subtle">
                    <div className="h-full w-[88.4%] bg-cyan-500 rounded-full" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-border-subtle/60 font-mono text-[9px]">
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>Safe Bunks Remaining:</span>
                    <span className="font-bold text-emerald-500">+4 lectures</span>
                  </div>
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>Target Policy:</span>
                    <span className="font-bold text-text-primary">75% Mandatory</span>
                  </div>
                </div>
              </div>

              {/* Subject Breakdown List */}
              <div className="sm:col-span-7 flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-2.5 space-y-1.5">
                <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-text-muted border-b border-border-subtle/50 pb-1 flex items-center justify-between">
                  <span>Course</span>
                  <span>Attendance</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-text-primary truncate max-w-[110px]">Data Science &amp; AI</span>
                  <span className="text-emerald-500 font-bold">92% (Safe)</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-text-primary truncate max-w-[110px]">FastAPI Architecture</span>
                  <span className="text-cyan-500 font-bold">89% (Safe)</span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-text-primary truncate max-w-[110px]">Computer Networks</span>
                  <span className="text-amber-500 font-bold">81% (Careful)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Fallback for non-OpportunityX flagship if any */}
        {!isRadar && !isCore && !isResume && !isVerify && !isSkeddo && (
          <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border-subtle bg-surface p-2 shadow-subtle">
              <Layers className="h-8 w-8" style={{ color: 'var(--color-accent-brand)' }} />
            </div>
            <div className="mt-2 text-sm font-bold text-text-primary">{project.name}</div>
          </div>
        )}
      </div>

      {/* Bottom Action / Status Bar */}
      <div className="flex items-center justify-between border-t border-border-subtle bg-surface/50 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] text-text-muted">
          <span>Engine: <strong className="text-text-secondary">{project.status}</strong></span>
          <span>•</span>
          <span className="hidden sm:inline">Tier: {project.tier.toUpperCase()}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold text-text-primary transition-all duration-200 hover:bg-surface-hover hover:text-text-primary group cursor-pointer"
        >
          <span>Inspect Architecture &amp; Specs</span>
          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
