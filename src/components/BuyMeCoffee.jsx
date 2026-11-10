import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowUpRight, Sparkles, Copy, Check, X, Smartphone, CheckCircle2 } from 'lucide-react';

const CONFIG = {
  upiId: 'opportunityx@axl',
  name: 'Anurag Verma',
  kofiUrl: 'https://ko-fi.com/',
};

export default function BuyMeCoffee() {
  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isMobile] = useState(
    () => typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  );
  const [hasPaid, setHasPaid] = useState(false);

  const COFFEE_TYPES = [
    {
      id: 'espresso',
      name: 'Espresso',
      price: '₹80',
      numericPrice: 80,
      description: 'Quick debug fuel',
      emoji: '☕',
    },
    {
      id: 'cortado',
      name: 'Cortado',
      price: '₹150',
      numericPrice: 150,
      description: 'Feature builder fuel',
      emoji: '🥛☕',
    },
    {
      id: 'coldbrew',
      name: 'Cold Brew',
      price: '₹250',
      numericPrice: 250,
      description: 'All-nighter fuel',
      emoji: '🧊☕',
    },
  ];

  const handleCoffeeSelect = (coffee) => {
    setSelectedCoffee(coffee);
    setHasPaid(false);
    setShowModal(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(CONFIG.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const upiUri = selectedCoffee
    ? `upi://pay?pa=${CONFIG.upiId}&pn=${encodeURIComponent(CONFIG.name)}&am=${selectedCoffee.numericPrice}&cu=INR&tn=Coffee%20for%20Anurag`
    : `upi://pay?pa=${CONFIG.upiId}&pn=${encodeURIComponent(CONFIG.name)}&cu=INR`;

  return (
    <section id="support" aria-label="Support the Builder" className="relative pb-24 pt-6 px-4 overflow-hidden bg-transparent">
      <div className="w-full max-w-4xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="glass-card border border-border-subtle p-8 md:p-10 rounded-3xl shadow-subtle relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left side: Message */}
            <div className="lg:col-span-6 text-left space-y-3.5">
              <div className="inline-flex items-center space-x-2 border border-border-subtle bg-surface px-3 py-1 rounded-full text-[10px] font-bold text-text-primary tracking-wider uppercase font-mono">
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--color-accent-brand)' }} />
                <span>Support the Craft</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-text-primary uppercase font-mono">
                Fuel the builds
              </h2>

              <p className="text-xs text-text-secondary font-medium leading-relaxed">
                I build tools like <strong className="text-text-primary">OpportunityX</strong> to make opportunity discovery effortless for students. Contributions go directly into server hosting, database APIs, and domain infrastructure.
              </p>

              <div className="flex items-center space-x-2 text-[11px] text-text-muted font-mono">
                <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                <span>100% of support funds tool hosting and development.</span>
              </div>
            </div>

            {/* Right side: Interactive Coffee Options */}
            <div className="lg:col-span-6 flex flex-col space-y-3.5 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {COFFEE_TYPES.map((coffee) => (
                  <button
                    key={coffee.id}
                    type="button"
                    onClick={() => handleCoffeeSelect(coffee)}
                    className="flex flex-col items-center justify-between p-3.5 rounded-2xl border text-center transition-all duration-200 cursor-pointer bg-surface border-border-subtle hover:border-border-strong hover:bg-surface-hover hover:scale-[1.02] shadow-sm"
                  >
                    <div className="text-2xl mb-1">{coffee.emoji}</div>
                    <div>
                      <div className="text-xs font-bold text-text-primary">{coffee.name}</div>
                      <div className="text-[10px] mt-0.5 leading-tight text-text-muted">
                        {coffee.description}
                      </div>
                    </div>
                    <div className="mt-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-surface-elevated text-text-primary border border-border-subtle">
                      {coffee.price}
                    </div>
                  </button>
                ))}
              </div>

              {/* Direct UPI pay button */}
              <button
                type="button"
                onClick={() => handleCoffeeSelect(null)}
                className="flex items-center justify-center space-x-2 py-3 w-full border border-border-subtle bg-surface text-text-primary hover:bg-surface-hover hover:border-border-strong text-xs font-mono font-bold rounded-xl transition-all duration-200 cursor-pointer"
              >
                <span>Support via Custom UPI</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Render modal in portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showModal && (
              <div className="fixed inset-0 z-[9999] overflow-y-auto flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowModal(false)}
                  className="absolute inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
                />

                {/* Modal Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-[10000] w-full max-w-sm bg-canvas p-6 rounded-3xl shadow-glass-xl border border-border-strong text-center overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="absolute top-4 right-4 p-2 rounded-full border border-border-subtle bg-surface hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <AnimatePresence mode="wait">
                    {!hasPaid ? (
                      <motion.div
                        key="payment-step"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center space-y-4"
                      >
                        <div className="text-3xl mt-2">
                          {selectedCoffee ? selectedCoffee.emoji : '☕'}
                        </div>

                        <div className="space-y-1">
                          <h3 className="text-base font-bold tracking-tight text-text-primary uppercase font-mono">
                            {selectedCoffee ? `Fuel: ${selectedCoffee.name}` : 'Support Anurag'}
                          </h3>
                          <p className="text-xs text-text-muted font-mono">
                            {selectedCoffee
                              ? `Amount: ${selectedCoffee.price}`
                              : 'Scan using any UPI App (GPay/Paytm/PhonePe)'}
                          </p>
                        </div>

                        {/* QR Code Container */}
                        <div className="p-3 bg-black rounded-2xl border border-border-strong shadow-md flex items-center justify-center">
                          <img
                            src="/upi-qr.png"
                            alt="Anurag Verma Software Engineer UPI Support QR Code"
                            width="192"
                            height="192"
                            className="w-48 h-auto rounded-xl select-none object-contain no-mono-filter"
                            loading="lazy"
                          />
                        </div>

                        <div className="text-[10px] text-text-muted font-mono tracking-widest uppercase">
                          Scan with GPay · PhonePe · Paytm
                        </div>

                        {/* UPI copy area */}
                        <div className="w-full flex items-center justify-between p-2.5 rounded-xl bg-surface border border-border-subtle">
                          <span className="text-[11px] font-mono text-text-primary font-bold select-all">
                            {CONFIG.upiId}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="p-1 rounded-lg border border-border-subtle bg-surface-elevated text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                            title="Copy UPI ID"
                          >
                            {copied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        {/* Mobile direct deep link */}
                        {isMobile && (
                          <a
                            href={upiUri}
                            className="flex items-center justify-center space-x-2 py-2.5 w-full text-white text-xs font-bold rounded-xl shadow-subtle"
                            style={{ background: 'var(--brand-gradient)' }}
                          >
                            <Smartphone className="w-4 h-4" />
                            <span>Pay via UPI App Directly</span>
                          </a>
                        )}

                        {/* Completed Payment Button */}
                        <button
                          type="button"
                          onClick={() => setHasPaid(true)}
                          className="flex items-center justify-center space-x-2 py-3 w-full text-white text-xs font-bold rounded-xl shadow-subtle cursor-pointer uppercase"
                          style={{ background: 'var(--brand-gradient)' }}
                        >
                          <Heart className="w-3.5 h-3.5 fill-white animate-pulse" />
                          <span>I have completed the payment</span>
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="thank-you-step"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center space-y-4 py-6"
                      >
                        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                          <CheckCircle2 className="w-8 h-8" />
                        </div>

                        <div className="space-y-1.5 text-center">
                          <h4 className="text-lg font-bold text-text-primary">
                            Thank you for your support!
                          </h4>
                          <p className="text-xs text-text-secondary leading-relaxed px-2">
                            Your contribution directly supports domain servers, database APIs, and keeps open-source student tools online.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowModal(false)}
                          className="mt-2 px-6 py-2 border border-border-strong bg-surface text-text-primary text-xs font-mono font-bold rounded-xl cursor-pointer"
                        >
                          Close
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
