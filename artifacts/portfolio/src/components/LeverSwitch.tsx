import React, { useRef } from 'react';
import { motion } from 'framer-motion';

interface LeverSwitchProps {
  isTorchOn: boolean;
  onToggle: () => void;
}

export function LeverSwitch({ isTorchOn, onToggle }: LeverSwitchProps) {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playClickSound = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'square';
    // Higher pitch for ON, lower for OFF
    osc.frequency.setValueAtTime(isTorchOn ? 200 : 400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isTorchOn ? 150 : 300, ctx.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const handleToggle = () => {
    playClickSound();
    onToggle();
  };

  return (
    <div className="fixed right-8 top-1/3 z-[60] flex flex-col items-center gap-4">
      <div 
        className={`text-xs font-mono tracking-widest transition-all duration-500 ${
          isTorchOn 
            ? 'text-primary drop-shadow-[0_0_8px_rgba(60,120,255,0.9)]' 
            : 'text-muted-foreground opacity-30'
        }`}
      >
        TORCH
      </div>
      
      <button
        onClick={handleToggle}
        className="relative w-12 h-32 bg-card rounded-md border border-border/50 shadow-2xl flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary/50 overflow-hidden"
        aria-label="Toggle Torch"
      >
        {/* Switch base groove */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />
        <div className="w-4 h-24 bg-black/60 rounded-full shadow-inner" />
        
        {/* The lever itself */}
        <motion.div 
          className="absolute w-8 h-12 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded shadow-[0_4px_10px_rgba(0,0,0,0.5)] border border-zinc-600 flex items-center justify-center cursor-pointer"
          animate={{ 
            y: isTorchOn ? -24 : 24,
            rotateX: isTorchOn ? 15 : -15 
          }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 25 
          }}
        >
          {/* Grip lines */}
          <div className="flex flex-col gap-1">
            <div className="w-4 h-[2px] bg-zinc-500 rounded-full" />
            <div className="w-4 h-[2px] bg-zinc-500 rounded-full" />
            <div className="w-4 h-[2px] bg-zinc-500 rounded-full" />
          </div>
        </motion.div>
      </button>
    </div>
  );
}
