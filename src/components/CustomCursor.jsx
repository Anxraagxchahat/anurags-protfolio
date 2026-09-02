import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isFine && !isTouch && !isReduced && window.innerWidth >= 1024;
  });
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
    if (!enabled) return;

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

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleOver);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 1.5 : 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="pointer-events-none fixed left-0 top-0 z-[100000] h-2 w-2 rounded-full"
      >
        <span
          className="block h-full w-full rounded-full shadow-sm"
          style={{ backgroundColor: 'var(--color-accent-brand)' }}
        />
      </motion.div>

      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: hovered ? 1.4 : 1,
          opacity: hovered ? 0.8 : 0.4,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 25 }}
        className="pointer-events-none fixed left-0 top-0 z-[99999] h-7 w-7 rounded-full border border-border-strong"
      />
    </>
  );
}
