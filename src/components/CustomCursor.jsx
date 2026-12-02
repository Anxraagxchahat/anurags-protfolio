import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function ActiveCursor() {
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.2 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const ringConfig = { damping: 22, stiffness: 150, mass: 0.5 };
  const ringX = useSpring(cursorX, ringConfig);
  const ringY = useSpring(cursorY, ringConfig);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        !!target.closest('a') ||
        !!target.closest('button') ||
        target.getAttribute('role') === 'button';
      setHovered(isInteractive);
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden custom-cursor-layer" aria-hidden="true">
      {/* Precision center dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="pointer-events-none fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full"
        animate={{ scale: hovered ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <span
          className="block h-full w-full rounded-full"
          style={{ backgroundColor: 'var(--color-accent-brand)' }}
        />
      </motion.div>

      {/* Lagging magnetic ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed top-0 left-0 -ml-4 -mt-4 h-8 w-8 rounded-full border"
        animate={{
          scale: hovered ? 1.5 : 1,
          borderColor: hovered
            ? 'var(--color-accent-brand)'
            : 'var(--color-border-strong)',
          backgroundColor: hovered
            ? 'var(--color-accent-subtle)'
            : 'transparent',
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isFine && !isTouch && !isReduced && window.innerWidth >= 1024;
  });

  if (!enabled) return null;
  return <ActiveCursor />;
}
