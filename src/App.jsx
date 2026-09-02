import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { useSmoothScroll } from './lib/useSmoothScroll';
import { EASE } from './lib/motion';
import AuroraBackground from './components/ui/AuroraBackground';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Exploring from './components/Exploring';
import Journey from './components/Journey';
import Contact from './components/Contact';
import BuyMeCoffee from './components/BuyMeCoffee';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function PortfolioApp() {
  const [loading, setLoading] = useState(true);

  // Smooth scroll enabled once loader completes
  useSmoothScroll({ enabled: !loading });

  return (
    <div className="relative min-h-screen bg-canvas text-text-primary selection:bg-accent-subtle selection:text-accent-brand">
      {/* Background Ambience */}
      <AuroraBackground />

      {/* Intro Loader */}
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE.expo }}
          className="relative flex min-h-screen flex-col"
        >
          <CustomCursor />
          <Navbar />

          <main className="relative z-10 flex w-full flex-col">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Exploring />
            <Journey />
            <Contact />
            <BuyMeCoffee />
          </main>

          <Footer />
        </motion.div>
      )}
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
