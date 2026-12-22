import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let start: number | null = null;
    const duration = 950;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 650);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] px-6 py-8 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] md:px-12 md:py-10 ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden={exiting}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold tracking-[0.26em] text-[#F4F1EC] uppercase">
          KRONEN
        </span>
        <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#8C8881] uppercase">
          DATUM // ARCH · ENG · CONST
        </span>
      </div>

      <div className="my-auto flex flex-col gap-4">
        <div className="overflow-hidden">
          <p className="font-mono-tech text-[11px] tracking-[0.28em] text-[#B89F80] uppercase">
            Initializing Architectural Film
          </p>
        </div>
        <div className="flex items-baseline justify-between border-b border-[#F4F1EC]/15 pb-4">
          <span className="font-display text-5xl font-bold tracking-tight text-[#F4F1EC] sm:text-7xl md:text-8xl">
            {String(progress).padStart(3, '0')}
            <span className="text-[#B89F80]">%</span>
          </span>
          <span className="font-mono-tech hidden text-xs tracking-[0.22em] text-[#8C8881] uppercase sm:block">
            PRECISION IN CONCRETE &amp; STEEL
          </span>
        </div>
        <div className="h-[1px] w-full bg-[#F4F1EC]/10">
          <div
            className="h-full bg-[#B89F80] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8C8881] uppercase">
          ZURICH · CALIFORNIA · FRANKFURT
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8C8881] uppercase">
          EST. ARCHITECTURAL PRACTICE
        </span>
      </div>
    </div>
  );
};
