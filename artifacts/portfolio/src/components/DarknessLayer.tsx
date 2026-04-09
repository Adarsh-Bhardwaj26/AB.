import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DarknessLayerProps {
  isTorchOn: boolean;
}

/**
 * DarknessLayer — fixed at z-40, ABOVE all content (z-10).
 *
 * When torch is OFF:
 *  - A near-opaque dark overlay covers the page
 *  - A CSS mask with a radial gradient "hole" follows the cursor,
 *    cutting through the darkness to reveal content beneath
 *  - A soft blue moonlight glow adds luminance around the cursor hole
 *
 * When torch is ON:
 *  - Darkness fades to opacity 0 — everything visible, mask irrelevant
 */
export function DarknessLayer({ isTorchOn }: DarknessLayerProps) {
  const darknessRef = useRef<HTMLDivElement>(null);
  const glowOuterRef = useRef<HTMLDivElement>(null);
  const glowInnerRef = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLDivElement>(null);

  const isTorchOnRef = useRef(isTorchOn);
  const cursorRaw = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const cursorSmooth = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const rafRef = useRef<number>(0);
  const glowOpacity = useRef(isTorchOn ? 0 : 1);
  const timeRef = useRef(0);
  const flickerSeed = useRef(Math.random() * 100);

  useEffect(() => {
    isTorchOnRef.current = isTorchOn;
  }, [isTorchOn]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorRaw.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    let lastTime = performance.now();

    function loop(now: number) {
      rafRef.current = requestAnimationFrame(loop);
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      timeRef.current += delta;

      // Slightly floaty lerp — moonlight drifts
      cursorSmooth.current.x += (cursorRaw.current.x - cursorSmooth.current.x) * 0.07;
      cursorSmooth.current.y += (cursorRaw.current.y - cursorSmooth.current.y) * 0.07;

      const { x, y } = cursorSmooth.current;
      const xPct = (x / window.innerWidth) * 100;
      const yPct = (y / window.innerHeight) * 100;

      // Fade glow in/out
      const targetGlow = isTorchOnRef.current ? 0 : 1;
      glowOpacity.current += (targetGlow - glowOpacity.current) * 0.07;
      const gop = glowOpacity.current;

      // Subtle organic flicker
      const t = timeRef.current + flickerSeed.current;
      const flicker = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.7);
      const fR = 1 + 0.03 * Math.sin(t * 5.1);

      // ── CSS MASK on the darkness: creates a transparent hole at cursor ──
      if (darknessRef.current) {
        const mask = `radial-gradient(
          ellipse ${28 * fR}vw ${34 * fR}vh at ${xPct}% ${yPct}%,
          transparent 0%,
          transparent 22%,
          rgba(0,0,0,0.55) 52%,
          black 72%
        )`;
        // Only apply mask when glow is meaningful
        if (gop > 0.02) {
          darknessRef.current.style.webkitMaskImage = mask;
          darknessRef.current.style.maskImage = mask;
        } else {
          darknessRef.current.style.webkitMaskImage = 'none';
          darknessRef.current.style.maskImage = 'none';
        }
      }

      // ── OUTER moonlight halo ──
      if (glowOuterRef.current) {
        glowOuterRef.current.style.opacity = String(gop * flicker);
        glowOuterRef.current.style.background = `radial-gradient(
          ellipse ${22 * fR}vw ${26 * fR}vh at ${xPct}% ${yPct}%,
          rgba(100,160,255,0.20) 0%,
          rgba(70,130,255,0.12) 20%,
          rgba(50,100,220,0.06) 45%,
          transparent 70%
        )`;
      }

      // ── INNER bright core ──
      if (glowInnerRef.current) {
        const ir = 7 * fR;
        glowInnerRef.current.style.opacity = String(gop * flicker * 0.85);
        glowInnerRef.current.style.background = `radial-gradient(
          circle ${ir}vw at ${xPct}% ${yPct}%,
          rgba(200,225,255,0.28) 0%,
          rgba(130,185,255,0.14) 35%,
          rgba(80,140,255,0.06) 65%,
          transparent 85%
        )`;
      }

      // ── Ice-blue orb at cursor tip ──
      if (orb.current) {
        const orbOp = gop * (0.72 + 0.28 * Math.sin(t * 11.2));
        orb.current.style.opacity = String(orbOp);
        orb.current.style.transform = `translate(${x - 6}px, ${y - 6}px)`;
      }
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* ── DARKNESS (with cursor mask hole) ── */}
      <motion.div
        ref={darknessRef}
        className="absolute inset-0"
        style={{ background: '#010818' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isTorchOn ? 0 : 0.97 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      />

      {/* ── MOONLIGHT outer halo ── */}
      <div
        ref={glowOuterRef}
        style={{ position: 'absolute', inset: 0, willChange: 'background, opacity' }}
      />

      {/* ── MOONLIGHT inner core (screen blend for brightness) ── */}
      <div
        ref={glowInnerRef}
        style={{ position: 'absolute', inset: 0, willChange: 'background, opacity', mixBlendMode: 'screen' }}
      />

      {/* ── Ice-blue orb at exact cursor ── */}
      <div
        ref={orb}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(220,238,255,0.95) 0%, rgba(110,170,255,0.55) 55%, transparent 80%)',
          pointerEvents: 'none',
          willChange: 'transform, opacity',
          filter: 'blur(1.5px)',
          boxShadow: '0 0 10px 4px rgba(90,150,255,0.4)',
        }}
      />
    </div>
  );
}
