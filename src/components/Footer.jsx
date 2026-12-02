import { ArrowUp, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XTwitterIcon } from './ui/Icons';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border-subtle px-6 py-12 bg-canvas">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Left: Brand & Title */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <a
            href="#home"
            className="text-sm font-bold uppercase tracking-[0.14em] text-text-primary"
          >
            Anurag<span className="text-text-muted">.Verma</span>
          </a>
          <span className="font-mono text-[11px] text-text-muted">
            Founder @ OpportunityX · BCA Data Science &amp; AI
          </span>
        </div>

        {/* Center: Social & Ecosystem Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
          <a
            href="https://opportunityx.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-text-secondary hover:text-text-primary transition-colors"
          >
            <span>OpportunityX</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <span className="text-border-strong">•</span>

          <a
            href="https://github.com/Anxraagxchahat"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <span className="text-border-strong">•</span>

          <a
            href="https://www.linkedin.com/in/anuragverma-opportunityx/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>

          <span className="text-border-strong">•</span>

          <a
            href="https://x.com/TheOpportunityX"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
          >
            <XTwitterIcon className="h-3 w-3" />
            <span>X</span>
          </a>
        </div>

        {/* Right: Copyright & Back to Top */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] text-text-muted">
            &copy; {new Date().getFullYear()} Anurag Verma
          </span>

          <a
            href="#home"
            title="Back to Top"
            aria-label="Back to Top"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-text-muted transition-all duration-200 hover:border-border-strong hover:text-text-primary hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
