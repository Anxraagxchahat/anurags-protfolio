import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, ArrowRight, MessageSquare, Check } from 'lucide-react';
import SectionShell from './ui/SectionShell';
import { socialLinks } from '../data/socialLinks';
import { VIEWPORT, EASE } from '../lib/motion';

const FIELD_CLASS =
  'w-full rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all duration-200 focus:border-border-strong focus:bg-surface-elevated focus:ring-1 focus:ring-border-strong';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activationRequired, setActivationRequired] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/vermakumaranurag@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `New Developer Portfolio Message from ${formState.name}`,
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      if (response.ok) {
        if (data.success === 'true') {
          setSubmitted(true);
          setActivationRequired(false);
          setFormState({ name: '', email: '', message: '' });
          setTimeout(() => {
            setSubmitted(false);
          }, 6000);
        } else if (
          data.message &&
          (data.message.includes('Activation') || data.message.includes('activate'))
        ) {
          setSubmitted(true);
          setActivationRequired(true);
          setFormState({ name: '', email: '', message: '' });
        } else {
          setError(data.message || 'Failed to send message. Please try again.');
        }
      } else {
        setError('Failed to send message. Please try again or reach out directly via email.');
      }
    } catch (err) {
      console.error(err);
      setError('A network error occurred. Please check your connection or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionShell
      id="contact"
      eyebrow="Direct Line"
      title="Open for"
      accent="collaborations"
      className="border-t border-border-subtle"
      intro="Actively seeking software engineering internships, technical collaborations, and product-building opportunities."
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Contact Narrative & Direct Channels */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight text-text-primary md:text-3xl">
              Let&apos;s build high-leverage products together.
            </h3>
            <p className="text-sm leading-relaxed text-text-secondary">
              Whether you want to discuss full-stack FastAPI + React architectures, AI/ML
              integrations, opportunity accessibility frameworks, or discuss an internship role, my
              inbox is open.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Direct Channels
            </span>
            {socialLinks.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                target={soc.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={soc.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="group flex items-center justify-between rounded-2xl glass-card p-4 border border-border-subtle transition-all duration-200 hover:border-border-strong hover:bg-surface-hover"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-primary">
                    <Mail className="h-4 w-4" style={{ color: 'var(--color-accent-brand)' }} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-text-primary">{soc.name}</div>
                    <div className="text-[11px] text-text-muted font-mono">{soc.label}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-text-primary" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 text-xs font-mono text-text-muted">
            <MessageSquare className="h-4 w-4 text-emerald-500" />
            <span>Response time: Typically under 4 hours.</span>
          </div>
        </div>

        {/* Right: Functional FormSubmit AJAX Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7, ease: EASE.expo }}
          className="lg:col-span-7"
        >
          <div className="glass-card flex h-full flex-col justify-center rounded-3xl border border-border-subtle p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full text-white text-xl shadow-subtle"
                  style={{ background: 'var(--brand-gradient)' }}
                >
                  <Check className="h-6 w-6" />
                </div>

                {activationRequired ? (
                  <div className="space-y-2 max-w-sm">
                    <h4 className="text-lg font-bold text-text-primary">Form Activation Notice</h4>
                    <p className="text-xs leading-relaxed text-text-muted">
                      FormSubmit requires an initial activation. An email was dispatched to{' '}
                      <strong className="text-text-primary">vermakumaranurag@gmail.com</strong>.
                      Please activate the form endpoint.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setActivationRequired(false);
                      }}
                      className="mt-3 rounded-xl border border-border-strong bg-surface px-4 py-2 font-mono text-xs text-text-primary hover:bg-surface-hover cursor-pointer"
                    >
                      Reset Form
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1 max-w-sm">
                    <h4 className="text-lg font-bold text-text-primary">Message Transmitted!</h4>
                    <p className="text-xs leading-relaxed text-text-muted">
                      Thank you for reaching out. Anurag will review your message and reply promptly.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className={FIELD_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="alex@company.com"
                    className={FIELD_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Project / Collaboration Brief
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your product requirements, internship role, or project..."
                    className={`${FIELD_CLASS} resize-none`}
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-500">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-subtle transition-all duration-200 hover:brightness-105 disabled:opacity-50 cursor-pointer"
                  style={{ background: 'var(--brand-gradient)' }}
                >
                  <span>{isSubmitting ? 'Transmitting Dispatch...' : 'Transmit Message'}</span>
                  {!isSubmitting && <Send className="h-3.5 w-3.5" />}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
