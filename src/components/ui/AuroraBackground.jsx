import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function AuroraBackground({ interactive = true }) {
  const glowRef = useRef(null);
  const { isMonochrome, isDark } = useTheme();

  useEffect(() => {
    if (!interactive) return;
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.4;
    let cx = tx;
    let cy = ty;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `translate3d(${cx - 250}px, ${cy - 250}px, 0)`;
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [interactive]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-canvas" aria-hidden="true">
      {/* Subtle ambient gradient highlights (Zero orange in monochrome) */}
      {!isMonochrome && (
        <>
          <div
            className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(255,107,0,0.3) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute top-[40%] -right-[15%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(255,133,51,0.2) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(255,133,51,0.12) 0%, transparent 70%)',
            }}
          />
        </>
      )}

      {/* Subtle technical grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--color-border-strong) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 85%)',
        }}
      />

      {/* Smooth mouse follow light */}
      {interactive && (
        <div
          ref={glowRef}
          className="hidden md:block absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: isMonochrome
              ? 'radial-gradient(circle, rgba(120,120,120,0.08), transparent 70%)'
              : 'radial-gradient(circle, var(--color-accent-subtle), transparent 70%)',
          }}
        />
      )}
    </div>
  );
}
