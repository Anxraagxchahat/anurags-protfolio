import { useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { useSmoothScroll } from './lib/useSmoothScroll';
import AuroraBackground from './components/ui/AuroraBackground';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';

// Lazy-load below-the-fold modules to minimize initial bundle & main-thread execution
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Exploring = lazy(() => import('./components/Exploring'));
const Journey = lazy(() => import('./components/Journey'));
const Contact = lazy(() => import('./components/Contact'));
const BuyMeCoffee = lazy(() => import('./components/BuyMeCoffee'));
const Footer = lazy(() => import('./components/Footer'));

function PortfolioApp() {
  const [loading, setLoading] = useState(true);

  // Smooth scroll enabled once loader completes
  useSmoothScroll({ enabled: !loading });

  return (
    <div className="relative min-h-screen bg-canvas text-text-primary selection:bg-accent-subtle selection:text-accent-brand">
      {/* Background Ambience */}
      <AuroraBackground />

      {/* Intro Loader overlay — does not unmount hero so DOM & LCP are immediate */}
      <AnimatePresence>
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="relative flex min-h-screen flex-col">
        <CustomCursor />
        <Navbar />

        <main className="relative z-10 flex w-full flex-col">
          <Hero />

          <Suspense fallback={<div className="min-h-[120px]" />}>
            <About />
            <Skills />
            <Projects />
            <Exploring />
            <Journey />
            <Contact />
            <BuyMeCoffee />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
