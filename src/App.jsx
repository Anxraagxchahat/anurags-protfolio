import { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useSmoothScroll } from './lib/useSmoothScroll';
import AuroraBackground from './components/ui/AuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';

// Lazy-load below-the-fold sections to minimize initial JS parse & boost Core Web Vitals
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Exploring = lazy(() => import('./components/Exploring'));
const Journey = lazy(() => import('./components/Journey'));
const Contact = lazy(() => import('./components/Contact'));
const SupportFuel = lazy(() => import('./components/SupportFuel'));
const Footer = lazy(() => import('./components/Footer'));

function PortfolioApp() {
  useSmoothScroll({ enabled: true });

  return (
    <div className="relative min-h-screen bg-canvas text-text-primary selection:bg-accent-subtle selection:text-accent-brand">
      {/* Skip-to-Content Accessibility & SXO Shortcut */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:border focus:border-border-strong focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-text-primary focus:shadow-glass-xl focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Background Ambience */}
      <AuroraBackground />

      <div className="relative flex min-h-screen flex-col">
        <CustomCursor />
        <Navbar />

        <main id="main-content" tabIndex={-1} className="relative z-10 flex w-full flex-col focus:outline-none">
          <Hero />

          <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
            <About />
            <Skills />
            <Projects />
            <Exploring />
            <Journey />
            <Contact />
            <SupportFuel />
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
