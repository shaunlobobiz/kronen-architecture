import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INTRO_VIDEO } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

gsap.registerPlugin(ScrollTrigger);

export const IntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (maskRef.current && sectionRef.current) {
        gsap.fromTo(
          maskRef.current,
          { clipPath: 'inset(10% 8% 10% 8%)', scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: maskRef.current,
              start: 'top 88%',
              end: 'top 25%',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.intro-fade',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-[#F4F1EC]/10 bg-[#09090B] py-20 sm:py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        {/* Top Editorial Row */}
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="intro-fade mb-4 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
                02 / 08 — THE PRACTICE
              </span>
              <span className="h-[1px] w-12 bg-[#B89F80]/50" />
            </div>
            <h2 className="intro-fade font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-6xl md:text-7xl">
              VISION INTO
              <br />
              <span className="font-serif-editorial font-normal italic text-[#B89F80]">
                STRUCTURE.
              </span>
            </h2>
          </div>

          <div className="intro-fade lg:col-span-5">
            <p className="text-base leading-relaxed text-[#F4F1EC]/85 sm:text-lg">
              Most projects fracture between the architect’s studio and the construction site. KRONEN eliminates that divide.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#8C8881] sm:text-base">
              We unite architectural vision, structural engineering, and disciplined site construction under one roof—transforming ambitious residential and commercial concepts into permanent concrete, steel, and stone reality.
            </p>
          </div>
        </div>

        {/* Cinematic Unmasking Video Frame */}
        <div
          ref={maskRef}
          data-cursor="REEL 02"
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#121214] will-change-transform sm:aspect-[16/9] lg:aspect-[21/9]"
        >
          <ReelVideo
            asset={INTRO_VIDEO}
            showFrameTicks
            reelLabel="REEL 02 // STRUCTURAL FORM"
            className="h-full w-full"
            overlayClassName="bg-gradient-to-t from-[#09090B]/85 via-transparent to-[#09090B]/30"
          />

          <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-20 flex flex-col justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#B89F80] uppercase">
                INTEGRATED AUTHORSHIP
              </span>
              <p className="font-display mt-1 text-lg font-semibold tracking-tight text-[#F4F1EC] sm:text-2xl">
                Every millimeter engineered before ground is broken.
              </p>
            </div>
            <div className="flex gap-6 border-t border-[#F4F1EC]/20 pt-3 sm:border-t-0 sm:pt-0">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                  DISCIPLINE
                </p>
                <p className="text-xs font-medium text-[#F4F1EC]">Architecture + Structural</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                  EXECUTION
                </p>
                <p className="text-xs font-medium text-[#F4F1EC]">Design-Build Turnkey</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
