import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isPointerFine, setIsPointerFine] = useState<boolean>(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setIsPointerFine(fine);
    if (!fine) return;

    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute('data-cursor') || 'VIEW');
      } else {
        setLabel('');
      }
    };

    const onLeave = () => setIsVisible(false);

    const loop = () => {
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isPointerFine) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-300 ${
          label
            ? 'h-20 w-20 border-[#B89F80] bg-[#09090B]/85 backdrop-blur-sm'
            : 'h-4 w-4 border-[#F4F1EC]/70 bg-transparent'
        }`}
      >
        {label ? (
          <span className="font-mono-tech text-center text-[9px] font-medium tracking-[0.2em] text-[#F4F1EC] uppercase">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#B89F80]" />
        )}
      </div>
    </div>
  );
};
