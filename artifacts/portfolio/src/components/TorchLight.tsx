import React, { useRef, useState, useEffect, Component, ErrorInfo, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface TorchLightProps {
  isTorchOn: boolean;
  scrollY: number;
  mousePos: { x: number; y: number };
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {}
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!ctx;
  } catch {
    return false;
  }
}

function ThreeCanvas({ isTorchOn, scrollY, mousePos }: TorchLightProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stateRef = useRef({ isTorchOn, scrollY, mousePos, intensity: 0 });

  useEffect(() => {
    stateRef.current = { isTorchOn, scrollY, mousePos, intensity: stateRef.current.intensity };
  }, [isTorchOn, scrollY, mousePos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let THREE: typeof import('three') | null = null;
    let renderer: import('three').WebGLRenderer | null = null;
    let scene: import('three').Scene | null = null;
    let camera: import('three').PerspectiveCamera | null = null;
    let pointLight: import('three').PointLight | null = null;
    let particles: import('three').Points | null = null;
    let particlePositions: Float32Array;
    let particleVelocities: Float32Array;

    async function init() {
      try {
        THREE = await import('three');
        renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
        renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);

        scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x01050f, 5, 20);

        camera = new THREE.PerspectiveCamera(75, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
        camera.position.set(0, 0, 5);

        pointLight = new THREE.PointLight(0x4488ff, 0, 20, 2);
        pointLight.position.set(0, 5, 2);
        scene.add(pointLight);

        const ambientLight = new THREE.AmbientLight(0x0a1535, 0.015);
        scene.add(ambientLight);

        const count = 120;
        particlePositions = new Float32Array(count * 3);
        particleVelocities = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          particlePositions[i * 3] = (Math.random() - 0.5) * 8;
          particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
          particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
          particleVelocities[i * 3] = (Math.random() - 0.5) * 0.01;
          particleVelocities[i * 3 + 1] = Math.random() * 0.02 + 0.005;
          particleVelocities[i * 3 + 2] = 0;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const mat = new THREE.PointsMaterial({ color: 0x6aabff, size: 0.04, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
        particles = new THREE.Points(geo, mat);
        scene.add(particles);

        let lastTime = performance.now();
        function animate(now: number) {
          animRef.current = requestAnimationFrame(animate);
          const delta = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          const s = stateRef.current;
          if (!pointLight || !particles || !scene || !camera || !renderer || !THREE) return;

          const targetIntensity = s.isTorchOn ? 2.5 : 0;
          stateRef.current.intensity += (targetIntensity - stateRef.current.intensity) * Math.min(1, delta * 3);
          pointLight.intensity = stateRef.current.intensity;

          const targetX = s.mousePos.x * 2;
          const targetY = 5 - s.scrollY * 0.008;
          pointLight.position.x += (targetX - pointLight.position.x) * Math.min(1, delta * 2);
          pointLight.position.y += (targetY - pointLight.position.y) * Math.min(1, delta * 2);

          const pmat = particles.material as import('three').PointsMaterial;
          pmat.opacity += ((s.isTorchOn ? 0.5 : 0) - pmat.opacity) * Math.min(1, delta * 2);

          const pos = (particles.geometry as import('three').BufferGeometry).getAttribute('position') as import('three').BufferAttribute;
          for (let i = 0; i < 120; i++) {
            particlePositions[i * 3] += particleVelocities[i * 3];
            particlePositions[i * 3 + 1] += particleVelocities[i * 3 + 1];
            if (particlePositions[i * 3 + 1] > 10) {
              particlePositions[i * 3 + 1] = -10;
              particlePositions[i * 3] = (Math.random() - 0.5) * 8;
            }
          }
          pos.needsUpdate = true;
          renderer.render(scene, camera);
        }
        animate(performance.now());

        const handleResize = () => {
          if (!canvas || !renderer || !camera) return;
          renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
          camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
          camera.updateProjectionMatrix();
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      } catch {
        // WebGL not available, silent fallback
      }
    }

    const cleanup = init();
    return () => {
      cancelAnimationFrame(animRef.current);
      cleanup.then(fn => fn && fn());
      renderer?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}

/**
 * CursorTorch — blue flashlight beam following cursor when torch is ON.
 * RAF + direct DOM mutation, 60fps, no re-renders.
 */
function CursorTorch({ isTorchOn }: { isTorchOn: boolean }) {
  const beamRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const isTorchOnRef = useRef(isTorchOn);
  const cursorRaw = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const cursorSmooth = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const rafRef = useRef<number>(0);
  const opacityRef = useRef(isTorchOn ? 1 : 0);

  useEffect(() => { isTorchOnRef.current = isTorchOn; }, [isTorchOn]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => { cursorRaw.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMove, { passive: true });

    function loop() {
      rafRef.current = requestAnimationFrame(loop);
      cursorSmooth.current.x += (cursorRaw.current.x - cursorSmooth.current.x) * 0.08;
      cursorSmooth.current.y += (cursorRaw.current.y - cursorSmooth.current.y) * 0.08;
      const { x, y } = cursorSmooth.current;
      const xPct = (x / window.innerWidth) * 100;
      const yPct = (y / window.innerHeight) * 100;

      opacityRef.current += ((isTorchOnRef.current ? 1 : 0) - opacityRef.current) * 0.07;
      const op = opacityRef.current;

      if (beamRef.current) {
        beamRef.current.style.opacity = String(op);
        beamRef.current.style.background = `radial-gradient(
          ellipse 28vw 32vh at ${xPct}% ${yPct}%,
          rgba(80,150,255,0.22) 0%,
          rgba(60,120,255,0.12) 20%,
          rgba(40,90,220,0.05) 45%,
          transparent 70%
        )`;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = String(op * 0.8);
        glowRef.current.style.background = `radial-gradient(
          circle 14vw at ${xPct}% ${yPct}%,
          rgba(140,190,255,0.14) 0%,
          rgba(80,150,255,0.07) 40%,
          transparent 70%
        )`;
      }
    }
    loop();
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={beamRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', willChange: 'background, opacity', mixBlendMode: 'screen' }} />
      <div ref={glowRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', willChange: 'background, opacity' }} />
    </>
  );
}

export function TorchLight({ isTorchOn, scrollY, mousePos }: TorchLightProps) {
  const [webglSupported, setWebglSupported] = useState(false);

  useEffect(() => { setWebglSupported(checkWebGLSupport()); }, []);

  const scrollPercent = typeof window !== 'undefined'
    ? (scrollY / Math.max(1, (document.documentElement.scrollHeight || 1) - (window.innerHeight || 1))) * 100
    : 0;

  const hangingX = 50 + mousePos.x * 5;
  const hangingY = Math.max(3, Math.min(95, scrollPercent));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-[#010818]">
      {webglSupported && (
        <WebGLErrorBoundary fallback={<div />}>
          <div className="absolute inset-0">
            <ThreeCanvas isTorchOn={isTorchOn} scrollY={scrollY} mousePos={mousePos} />
          </div>
        </WebGLErrorBoundary>
      )}

      {/* ── HANGING TORCH — scroll-driven blue cone ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isTorchOn ? 1 : 0 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        style={{ background: `radial-gradient(ellipse 55vw 65vh at ${hangingX}% ${hangingY}%, rgba(60,120,255,0.18) 0%, rgba(40,90,220,0.08) 35%, transparent 70%)` }}
      />
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: isTorchOn ? 1 : 0 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        style={{ background: `radial-gradient(circle 28vw at ${hangingX}% ${hangingY}%, rgba(100,160,255,0.07) 0%, transparent 60%)` }}
      />

      {/* ── CURSOR TORCH — blue flashlight ── */}
      <CursorTorch isTorchOn={isTorchOn} />

      {/* ── VIGNETTE ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 40%, rgba(0,0,10,0.6) 100%)' }}
      />
    </div>
  );
}
