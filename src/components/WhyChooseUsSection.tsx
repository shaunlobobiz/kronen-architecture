import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_VIDEOS } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    code: '01',
    title: 'Single-Point Accountability',
    statement:
      'One unified leadership team owns architecture, structural engineering, procurement, and construction—eliminating finger-pointing and change-order friction.',
  },
  {
    code: '02',
    title: 'Millimeter Tolerance Engineering',
    statement:
      'Every slab, cantilever, and steel junction is laser-surveyed and digitally clash-tested prior to site fabrication.',
  },
  {
    code: '03',
    title: 'Transparent Cost & Schedule',
    statement:
      'Open-book procurement, weekly drone progress reels, and direct executive reporting give clients complete financial and operational clarity.',
  },
  {
    code: '04',
    title: 'Generational Material Permanence',
    statement:
      'Architectural concrete, structural steel, and natural stone detailed to weather gracefully across decades rather than chasing short-lived trends.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pillar-row',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F4F1EC] py-20 text-[#121214] sm:py-28 md:py-36"
    >
      <div className="arch-grid-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="mb-14 grid gap-8 border-b border-[#121214]/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8A6D4B] uppercase">
                06 / 08 — THE KRONEN STANDARD
              </span>
              <span className="h-[1px] w-12 bg-[#8A6D4B]/50" />
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.94] tracking-[-0.03em] text-[#121214] uppercase sm:text-6xl md:text-7xl">
              BUILT ON{' '}
              <span className="font-serif-editorial font-normal italic text-[#8A6D4B]">
                CERTAINTY.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#121214]/80 sm:text-lg">
              Luxury in architecture is never surface ornament. It is structural quietness, water-tight detailing, disciplined site governance, and a structure delivered exactly as promised.
            </p>
          </div>
        </div>

        {/* Visual Storytelling Split: Dual Construction Reels + 4 Pillars */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Construction & Structural Footage */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#121214]">
              <ReelVideo
                asset={WHY_CHOOSE_VIDEOS.foundations}
                showFrameTicks
                reelLabel="STRUCTURAL FOUNDATIONS"
                className="h-full w-full"
                overlayClassName="bg-gradient-to-t from-[#121214]/80 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20">
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#B89F80] uppercase">
                  FIELD DISCIPLINE
                </p>
                <p className="font-display text-lg font-bold text-[#F4F1EC] uppercase">
                  Foundation &amp; Pour Rigor
                </p>
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden bg-[#121214] sm:mt-12">
              <ReelVideo
                asset={WHY_CHOOSE_VIDEOS.timelapse}
                showFrameTicks
                reelLabel="VERTICAL PROGRESSION"
                className="h-full w-full"
                overlayClassName="bg-gradient-to-t from-[#121214]/80 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20">
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#B89F80] uppercase">
                  PROGRAM CONTROL
                </p>
                <p className="font-display text-lg font-bold text-[#F4F1EC] uppercase">
                  Critical-Path Velocity
                </p>
              </div>
            </div>
          </div>

          {/* Right: 4 Architectural Pillars */}
          <div className="flex flex-col justify-center divide-y divide-[#121214]/15 border-y border-[#121214]/15 lg:col-span-6">
            {PILLARS.map((pillar) => (
              <div key={pillar.code} className="pillar-row py-6 sm:py-7">
                <div className="flex items-baseline gap-5">
                  <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#8A6D4B]">
                    {pillar.code}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#121214] uppercase sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#121214]/75 sm:text-base">
                      {pillar.statement}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
