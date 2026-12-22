import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const elevationMeters = (progress * 84).toFixed(1);

  return (
    <>
      {/* Top hairline progress on mobile */}
      <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-[#F4F1EC]/10 lg:hidden">
        <div
          className="h-full bg-[#B89F80] transition-all duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Architectural elevation rail on desktop */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[#8C8881] [writing-mode:vertical-rl]">
          EL. +{elevationMeters}M
        </span>
        <div className="relative h-32 w-[1px] bg-[#F4F1EC]/15">
          <div
            className="absolute left-0 top-0 w-full bg-[#B89F80]"
            style={{ height: `${progress * 100}%` }}
          />
          <div
            className="absolute -left-[2.5px] h-1.5 w-1.5 rounded-full bg-[#F4F1EC]"
            style={{ top: `calc(${progress * 100}% - 3px)` }}
          />
        </div>
        <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[#8C8881]">
          {Math.round(progress * 100)}%
        </span>
      </aside>
    </>
  );
};
