import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Layers,
  ShieldCheck,
  Radio,
  FileText,
  Lock,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { GithubIcon } from './ui/Icons';
import StatusBadge from './ui/StatusBadge';
import TechPill from './ui/TechPill';
import OpportunityXLogo from './ui/OpportunityXLogo';
import { useTheme } from '../context/ThemeContext';
import { EASE } from '../lib/motion';

export default function ProjectModal({ project, onClose }) {
  const [copied, setCopied] = useState(false);
  const scrollContainerRef = useRef(null);
  const { isLight, isMonochrome } = useTheme();
  const isLightMode = isLight || isMonochrome;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Save previous styles
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;

    // Completely lock background scrolling on both html and body
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [onClose]);

  if (!project) return null;

  const handleCopyLink = () => {
    if (project.liveUrl) {
      navigator.clipboard.writeText(project.liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Tailored Architectural Highlights based on Project
  const getHighlights = () => {
    if (project.id === 'opportunityx-verification') {
      return [
        { label: 'Security Standard', value: '256-bit ECDSA', icon: Lock },
        { label: 'Latency', value: '<20ms Verify', icon: Sparkles },
        { label: 'Storage Layer', value: 'Firestore + Cloud', icon: Layers },
        { label: 'Auth Requirement', value: 'Public / Zero Auth', icon: ShieldCheck },
      ];
    }
    if (project.id === 'opportunityx-radar') {
      return [
        { label: 'Indexed Tracks', value: '4,800+ Events', icon: Radio },
        { label: 'Search Latency', value: '<10ms Query', icon: Sparkles },
        { label: 'Alerting', value: 'Live Countdown', icon: Layers },
        { label: 'Domains', value: 'AI, Web3, Grants', icon: ShieldCheck },
      ];
    }
    if (project.id === 'opportunityx') {
      return [
        { label: 'Ecosystem Scale', value: '10k+ Builders', icon: Sparkles },
        { label: 'Connected Engines', value: '4 Core Systems', icon: Layers },
        { label: 'Reliability', value: '99.9% Uptime', icon: ShieldCheck },
        { label: 'Role', value: 'Parent Career OS', icon: Radio },
      ];
    }
    if (project.id === 'opportunityx-resume') {
      return [
        { label: 'ATS Parsing', value: '98/100 Score', icon: CheckCircle2 },
        { label: 'Cost', value: '100% Free Forever', icon: Sparkles },
        { label: 'Data Privacy', value: 'Client-Side Only', icon: Lock },
        { label: 'Export Standard', value: 'Clean A4 PDF', icon: FileText },
      ];
    }
    return [
      { label: 'Status', value: project.status, icon: Sparkles },
      { label: 'Category', value: project.category, icon: Layers },
      { label: 'Tier', value: project.tier.toUpperCase(), icon: ShieldCheck },
      { label: 'Stack Size', value: `${project.technologies.length} Techs`, icon: Cpu },
    ];
  };

  const highlights = getHighlights();

  // Explicit solid color palettes to eliminate any translucent bleed-through
  const shellBg = isLightMode ? '#FFFFFF' : '#0D0D11';
  const headerBg = isLightMode ? '#F8FAFC' : '#141419';
  const ribbonBg = isLightMode ? '#F1F5F9' : '#171720';
  const cardBg = isLightMode ? '#F8FAFC' : '#141419';
  const borderColor = isLightMode ? '#E2E8F0' : '#27272A';
  const textMain = isLightMode ? '#09090B' : '#FAFAFA';
  const textSecondary = isLightMode ? '#334155' : '#D4D4D8';
  const textMuted = isLightMode ? '#64748B' : '#A1A1AA';

  const modalContent = (
    <div
      onWheel={(e) => {
        e.stopPropagation();
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop += e.deltaY;
        }
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-8 overscroll-contain select-text"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer transition-opacity duration-200"
      />

      {/* Modal Shell — 100% Opaque Solid Container */}
      <motion.div
        onWheel={(e) => {
          e.stopPropagation();
          if (scrollContainerRef.current && !scrollContainerRef.current.contains(e.target)) {
            scrollContainerRef.current.scrollTop += e.deltaY;
          }
        }}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.22, ease: EASE.expo }}
        style={{ backgroundColor: shellBg, color: textMain }}
        className="relative z-10 my-auto flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-border-strong shadow-2xl opacity-100 overscroll-contain"
      >
        {/* Header Bar */}
        <div
          style={{ backgroundColor: headerBg, borderBottomColor: borderColor }}
          className="flex items-start justify-between border-b p-5 sm:p-6"
        >
          <div className="flex items-start gap-4">
            {/* Product Logo / Emblem */}
            <div
              style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1C1C24', borderColor }}
              className="flex h-14 w-14 sm:h-16 sm:w-16 flex-shrink-0 items-center justify-center rounded-2xl border p-2 shadow-sm overflow-hidden"
            >
              {project.isOpportunityX ? (
                <OpportunityXLogo
                  variant="icon"
                  className="h-full w-full object-contain"
                  alt={`${project.name} - OpportunityX Ecosystem`}
                />
              ) : project.logo ? (
                <img
                  src={typeof project.logo === 'object' ? (isLightMode ? project.logo.light : project.logo.dark) : project.logo}
                  alt={project.id === 'skeddo' ? 'Skeddo Attendance Dashboard' : `${project.name} - Anurag Verma Software Engineer`}
                  width="64"
                  height="64"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <Layers className="h-8 w-8" style={{ color: 'var(--color-accent-brand)' }} />
              )}
            </div>

            {/* Title & Metadata */}
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={project.status} />
                <span
                  style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1F1F28', borderColor, color: textMuted }}
                  className="rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                >
                  {project.category}
                </span>
                {project.ecosystem && (
                  <span
                    style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1F1F28', borderColor, color: textSecondary }}
                    className="rounded-md border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider font-semibold"
                  >
                    {project.ecosystem}
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:flex items-center gap-1 rounded-md border border-accent-brand/40 px-2 py-0.5 font-mono text-[10px] font-bold text-accent-brand transition-colors hover:brightness-110"
                  >
                    <span>{project.mockupUrl || 'Live Link'}</span>
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>

              <h3 id="modal-title" style={{ color: textMain }} className="text-2xl font-bold tracking-tight sm:text-3xl">
                {project.name}
              </h3>
              <p style={{ color: textSecondary }} className="font-mono text-xs sm:text-sm font-medium">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1F1F28', borderColor, color: textSecondary }}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-all hover:scale-105 hover:rotate-90 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Metrics Ribbon */}
        <div
          style={{ backgroundColor: ribbonBg, borderBottomColor: borderColor }}
          className="grid grid-cols-2 sm:grid-cols-4 border-b"
        >
          {highlights.map((h, i) => {
            const IconComponent = h.icon;
            return (
              <div
                key={h.label}
                style={{ borderRightColor: borderColor }}
                className={`p-3 sm:px-4 sm:py-3 flex items-center gap-2.5 ${
                  i !== highlights.length - 1 ? 'border-r' : ''
                }`}
              >
                <div
                  style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#141419', borderColor }}
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border text-accent-brand"
                >
                  <IconComponent className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 truncate">
                  <div style={{ color: textMuted }} className="font-mono text-[9px] uppercase tracking-wider truncate">
                    {h.label}
                  </div>
                  <div style={{ color: textMain }} className="font-bold text-xs truncate">
                    {h.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scrollable Body Content — 100% Solid Background */}
        <div
          ref={scrollContainerRef}
          style={{ backgroundColor: shellBg }}
          className="custom-scrollbar flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 md:p-8 space-y-7"
        >
          {/* 1. Overview & Architectural Vision */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4" style={{ color: 'var(--color-accent-brand)' }} />
              <h4 style={{ color: textMuted }} className="font-mono text-xs uppercase tracking-wider font-bold">
                System Architecture &amp; Overview
              </h4>
            </div>
            <p style={{ color: textSecondary }} className="text-sm leading-relaxed sm:text-[15px] font-normal">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* 2. Problem vs Engineered Solution */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Problem Card */}
            <div
              style={{
                backgroundColor: isLightMode ? '#FFFBEB' : '#1C150F',
                borderColor: isLightMode ? '#FDE68A' : '#78350F',
              }}
              className="rounded-2xl border p-5 space-y-2"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase font-bold text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                <span>The Problem / Vulnerability</span>
              </div>
              <p style={{ color: textSecondary }} className="text-xs sm:text-sm leading-relaxed">
                {project.problem ||
                  'Students and developers face fragmented workflows, unreliable validation, and high gatekeeping across traditional platforms.'}
              </p>
            </div>

            {/* Solution Card */}
            <div
              style={{
                backgroundColor: isLightMode ? '#ECFDF5' : '#0B1C15',
                borderColor: isLightMode ? '#A7F3D0' : '#065F46',
              }}
              className="rounded-2xl border p-5 space-y-2"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Engineered Architectural Solution</span>
              </div>
              <p style={{ color: textSecondary }} className="text-xs sm:text-sm leading-relaxed">
                {project.solution ||
                  'Engineered an end-to-end autonomous, zero-latency system providing transparent access, verifiable outcomes, and seamless developer user experience.'}
              </p>
            </div>
          </div>

          {/* 3. Key Technical Capabilities */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 style={{ color: textMuted }} className="font-mono text-xs uppercase tracking-wider font-bold">
                Key Technical Capabilities
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    style={{ backgroundColor: cardBg, borderColor }}
                    className="flex items-start gap-3 rounded-xl border p-3.5 transition-all duration-200"
                  >
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500 mt-0.5" />
                    <span style={{ color: textSecondary }} className="text-xs sm:text-sm leading-snug font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Engineering Challenges Overcome */}
          {project.challenges && project.challenges.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4" style={{ color: 'var(--color-accent-brand)' }} />
                <h4 style={{ color: textMuted }} className="font-mono text-xs uppercase tracking-wider font-bold">
                  Engineering Challenges &amp; Technical Tradeoffs
                </h4>
              </div>
              <div className="space-y-2.5">
                {project.challenges.map((ch, i) => (
                  <div
                    key={ch}
                    style={{ backgroundColor: cardBg, borderColor }}
                    className="flex items-start gap-3 rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed"
                  >
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border border-accent-brand/40 bg-accent-brand/10 font-mono text-xs font-bold text-accent-brand">
                      0{i + 1}
                    </span>
                    <span style={{ color: textSecondary }} className="pt-0.5 font-medium">
                      {ch}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Technologies & Stack */}
          <div className="space-y-3">
            <h4 style={{ color: textMuted }} className="font-mono text-xs uppercase tracking-wider font-bold">
              Architectural Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <TechPill key={t} name={t} />
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer Bar */}
        <div
          style={{ backgroundColor: headerBg, borderTopColor: borderColor }}
          className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4"
        >
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1F1F28', borderColor, color: textSecondary }}
                className="flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-colors hover:border-text-primary hover:text-text-primary"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.liveUrl && (
              <button
                type="button"
                onClick={handleCopyLink}
                style={{ backgroundColor: isLightMode ? '#FFFFFF' : '#1F1F28', borderColor, color: textMuted }}
                className="hidden sm:flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs transition-colors hover:border-text-primary hover:text-text-primary cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-500 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:brightness-105 hover:scale-[1.02]"
                style={{ background: 'var(--brand-gradient)' }}
              >
                <span>Launch Live System</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span
                style={{ backgroundColor: isLightMode ? '#F1F5F9' : '#1F1F28', borderColor, color: textMuted }}
                className="rounded-xl border px-4 py-2 font-mono text-xs"
              >
                Active Internal Build
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );

  if (typeof document === 'undefined') return null;

  return createPortal(modalContent, document.body);
}
