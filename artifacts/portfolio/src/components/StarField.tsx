import React, { useRef, useEffect } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  opacity: number;
  speed: number;
  twinkleOffset: number;
}

/**
 * StarField — a fixed, full-screen canvas with subtly twinkling stars.
 * Renders at z-0 behind all content, adds atmospheric depth to the
 * deep-blue background. Stars are painted once and twinkle via RAF.
 */
export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    /* Generate stars */
    const COUNT = 180;
    const stars: Star[] = Array.from({ length: COUNT }, () => ({
      x:             Math.random() * window.innerWidth,
      y:             Math.random() * window.innerHeight,
      r:             Math.random() * 1.1 + 0.2,
      opacity:       Math.random() * 0.5 + 0.1,
      speed:         Math.random() * 0.4 + 0.1,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    function draw() {
      rafRef.current = requestAnimationFrame(draw);
      t += 0.008;
      ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);

      stars.forEach(s => {
        const twinkle = s.opacity + 0.15 * Math.sin(t * s.speed + s.twinkleOffset);
        const alpha   = Math.max(0, Math.min(1, twinkle));
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(180, 210, 255, ${alpha})`;
        ctx!.fill();
      });
    }
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
