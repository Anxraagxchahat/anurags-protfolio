import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Zap, Cpu, Rocket, ShieldCheck } from 'lucide-react';

const RAZORPAY_BUTTON_ID = 'pl_U7DNRKjSXpdzKu';

const FUEL_TIERS = [
  {
    id: 'quick-debug',
    name: 'Quick Debug Fuel',
    price: '₹80',
    description: 'Keeps APIs & edge nodes warm',
    icon: Zap,
  },
  {
    id: 'feature-builder',
    name: 'Feature Builder',
    price: '₹150',
    description: 'Powers new student-first tools',
    icon: Cpu,
  },
  {
    id: 'all-nighter',
    name: 'All-Nighter Fuel',
    price: '₹250',
    description: 'Supports servers & infrastructure',
    icon: Rocket,
  },
];

export default function SupportFuel() {
  const formRef = useRef(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    // Clear previous script/button on remount (handles React StrictMode cleanly)
    form.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    script.dataset.payment_button_id = RAZORPAY_BUTTON_ID;
    script.async = true;
    form.appendChild(script);

    return () => {
      form.innerHTML = '';
    };
  }, []);

  const triggerRazorpayCheckout = () => {
    const trigger = formRef.current?.querySelector('button, a, .razorpay-payment-button');
    if (trigger) {
      trigger.click();
    }
  };

  return (
    <section
      id="support"
      aria-label="Fuel the Build"
      className="relative scroll-mt-20 pb-24 pt-6 px-4 overflow-hidden bg-transparent"
    >
      <div className="w-full max-w-4xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="glass-card border border-border-subtle p-6 sm:p-8 md:p-10 rounded-3xl shadow-subtle relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left side: Message */}
            <div className="lg:col-span-6 text-left space-y-3.5">
              <div className="inline-flex items-center space-x-2 border border-border-subtle bg-surface px-3 py-1 rounded-full text-[10px] font-bold text-text-primary tracking-wider uppercase font-mono">
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                <span>Support &amp; Contribute</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-text-primary uppercase font-mono">
                Fuel the Build
              </h2>

              <p className="text-xs text-text-secondary font-medium leading-relaxed">
                I build open-source and student-first tools like{' '}
                <strong className="text-text-primary">OpportunityX</strong> and{' '}
                <strong className="text-text-primary">Skeddo</strong> to make opportunity discovery
                and academic tracking effortless. Contributions go directly into server hosting,
                database APIs, and domain infrastructure.
              </p>

              <div className="flex items-center space-x-2 text-[11px] text-text-muted font-mono">
                <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse shrink-0" />
                <span>100% of contributions fund tool hosting and active development.</span>
              </div>
            </div>

            {/* Right side: Fuel Tiers + Razorpay Payment Button */}
            <div className="lg:col-span-6 flex flex-col space-y-4 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {FUEL_TIERS.map(({ id, name, price, description, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={triggerRazorpayCheckout}
                    className="flex flex-col items-center justify-between p-3.5 rounded-2xl border text-center transition-all duration-200 cursor-pointer bg-surface border-border-subtle hover:border-border-strong hover:bg-surface-hover hover:scale-[1.02] shadow-sm"
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated mb-2"
                      style={{ color: 'var(--color-accent-brand)' }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-text-primary leading-snug">{name}</div>
                      <div className="text-[10px] mt-1 leading-tight text-text-muted">
                        {description}
                      </div>
                    </div>
                    <div className="mt-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-surface-elevated text-text-primary border border-border-subtle">
                      {price}
                    </div>
                  </button>
                ))}
              </div>

              {/* Official Razorpay Hosted Payment Button */}
              <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border-subtle bg-surface/70 p-4">
                <form ref={formRef} className="flex items-center justify-center min-h-[42px]" />
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-muted">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>UPI · Cards · NetBanking · Custom Amount via Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
