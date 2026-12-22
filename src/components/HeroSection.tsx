import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_VIDEO } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';
import { ArchitecturalScene3D } from './ArchitecturalScene3D';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onStartProject: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onStartProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Cinematic camera push-in & depth parallax on scroll
      if (videoWrapRef.current && sectionRef.current) {
        gsap.to(videoWrapRef.current, {
          scale: 1.12,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current && sectionRef.current) {
        gsap.to(contentRef.current, {
          y: -60,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToProjects = () => {
    const el = document.querySelector('#projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#09090B]"
    >
      {/* Full-Screen Architectural Film Layer */}
      <div ref={videoWrapRef} className="absolute inset-0 will-change-transform">
        <ReelVideo
          asset={HERO_VIDEO}
          priority
          forceActive
          showFrameTicks
          reelLabel="REEL 01 // ARCHITECTURAL FILM"
          className="h-full w-full"
          overlayClassName="bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-[#09090B]/55"
        />
      </div>

      {/* Subtle 3D Architectural Wireframe Layer */}
      <ArchitecturalScene3D className="absolute inset-0 z-10 opacity-80" />

      {/* Editorial Foreground */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex w-full max-w-[1600px] flex-col justify-end px-5 pb-10 pt-32 sm:px-8 md:px-12 md:pb-14"
      >
        {/* Top Metadata Strip */}
        <div className="hero-reveal mb-5 flex flex-wrap items-center gap-3 sm:mb-7 sm:gap-5">
          <span className="font-mono-tech inline-flex items-center gap-2 border border-[#F4F1EC]/20 bg-[#09090B]/55 px-3 py-1 text-[10px] tracking-[0.24em] text-[#B89F80] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B89F80]" />
            KRONEN DESIGN-BUILD
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#F4F1EC]/70 uppercase">
            LUXURY RESIDENCES · COMMERCIAL LANDMARKS
          </span>
        </div>

        {/* Oversized Minimal Headline */}
        <h1 className="hero-reveal font-display max-w-6xl text-[2.65rem] font-extrabold leading-[0.93] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-6xl md:text-7xl lg:text-[6.2rem] xl:text-[7.25rem]">
          WE BUILD
          <br />
          <span className="text-[#F4F1EC]/90">BEYOND </span>
          <span className="font-serif-editorial font-normal italic tracking-[-0.02em] text-[#B89F80]">
            EXPECTATIONS.
          </span>
        </h1>

        {/* Bottom Action & Supporting Bar */}
        <div className="hero-reveal mt-8 flex flex-col justify-between gap-6 border-t border-[#F4F1EC]/15 pt-6 sm:mt-10 md:flex-row md:items-end">
          <div className="max-w-lg space-y-2">
            <p className="text-base font-light tracking-wide text-[#F4F1EC] sm:text-lg">
              Architecture. Engineering. Construction. Built to last.
            </p>
            <p className="text-xs leading-relaxed text-[#8C8881] sm:text-sm">
              Single-source architectural authorship and structural execution for uncompromising private and commercial commissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-2.5 bg-[#F4F1EC] px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#09090B] uppercase transition-all duration-300 hover:bg-[#B89F80]"
            >
              View Film Showcase
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={onStartProject}
              data-cursor="CONSULT"
              className="group inline-flex items-center gap-2 border border-[#F4F1EC]/30 bg-[#09090B]/50 px-5 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EC] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B89F80] hover:text-[#B89F80]"
            >
              Commission a Project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-reveal mt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-[1px] overflow-hidden bg-[#F4F1EC]/20">
              <div className="h-1/2 w-full animate-[bounce_2s_infinite] bg-[#B89F80]" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#8C8881] uppercase">
              Scroll to enter scene 02
            </span>
          </div>
          <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[#8C8881] uppercase sm:block">
            01 / 08 — OPENING
          </span>
        </div>
      </div>
    </section>
  );
};
