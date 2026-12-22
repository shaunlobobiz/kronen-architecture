import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative w-full overflow-hidden border-t border-[#F4F1EC]/10 bg-[#121214] py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-40" />

      {/* Section Header */}
      <div className="relative z-10 mx-auto mb-10 w-full max-w-[1600px] px-5 sm:px-8 md:px-12 lg:mb-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
                05 / 08 — METHODOLOGY
              </span>
              <span className="h-[1px] w-12 bg-[#B89F80]/50" />
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-5xl md:text-6xl">
              OUR{' '}
              <span className="font-serif-editorial font-normal italic text-[#B89F80]">
                PROCESS.
              </span>
            </h2>
          </div>

          <p className="font-mono-tech hidden text-[11px] tracking-[0.22em] text-[#8C8881] uppercase lg:block">
            SCROLL TO ADVANCE FILMSTRIP →
          </p>
        </div>
      </div>

      {/* Horizontal Filmstrip on Desktop / Vertical Stacked Reels on Mobile */}
      <div
        ref={trackRef}
        className="relative z-10 flex flex-col gap-6 px-5 sm:px-8 md:px-12 lg:flex-row lg:flex-nowrap lg:gap-8 lg:px-12"
      >
        {PROCESS_STAGES.map((stage) => (
          <article
            key={stage.step}
            className="group relative flex flex-col overflow-hidden border border-[#F4F1EC]/12 bg-[#09090B] lg:w-[540px] lg:shrink-0 xl:w-[620px]"
          >
            {/* Stage Reel Video */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090B] lg:aspect-[16/9]">
              <ReelVideo
                asset={stage.video}
                showFrameTicks
                reelLabel={`PHASE ${stage.step} // ${stage.title}`}
                className="h-full w-full"
                videoClassName="transition-transform duration-700 group-hover:scale-105"
                overlayClassName="bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent"
              />
              <span className="font-display pointer-events-none absolute left-5 top-4 z-20 text-4xl font-extrabold tracking-tight text-[#F4F1EC]/25 sm:text-5xl">
                {stage.step}
              </span>
            </div>

            {/* Stage Content */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-[#B89F80] uppercase">
                    {stage.step} — {stage.title}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F1EC] sm:text-3xl">
                  {stage.subtitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8C8881] sm:text-base">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#F4F1EC]/10 pt-4">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F4F1EC]/75 uppercase">
                  {stage.deliverable}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
