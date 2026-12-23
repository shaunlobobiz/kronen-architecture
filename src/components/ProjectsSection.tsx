import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, Play, Plus } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string>(PROJECTS[0]?.id ?? '');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.motion-accordion-item',
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.motion-accordion',
            start: 'top 82%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToProject = (id: string) => {
    setOpenId(id);
    const el = document.getElementById(`reel-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCardClick = (project: ProjectItem) => {
    if (openId === project.id) {
      // Already expanded — open the full architectural dossier
      onSelectProject(project);
    } else {
      setOpenId(project.id);
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent, project: ProjectItem) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(project);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full border-t border-[#F4F1EC]/10 bg-[#09090B] pt-20 sm:pt-28"
    >
      {/* Section Header */}
      <div className="mx-auto mb-12 max-w-[1600px] px-5 sm:mb-16 sm:px-8 md:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
                03 / 08 — SELECTED LANDMARKS
              </span>
              <span className="h-[1px] w-12 bg-[#B89F80]/50" />
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-6xl md:text-7xl">
              BUILT IN{' '}
              <span className="font-serif-editorial font-normal italic text-[#B89F80]">
                MOTION.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#8C8881] sm:text-base">
              Five living architectural reels. Select a title to expand its film, then open the
              full dossier.
            </p>
          </div>

          {/* Quick Jump Film Chapters */}
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:snap-none sm:px-0">
            {PROJECTS.map((proj, idx) => {
              const active = openId === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToProject(proj.id)}
                  className={`font-mono-tech inline-flex min-h-[40px] shrink-0 snap-start items-center border px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                    active
                      ? 'border-[#B89F80] bg-[#B89F80] text-[#09090B]'
                      : 'border-[#F4F1EC]/15 bg-[#121214] text-[#8C8881] hover:border-[#B89F80] hover:text-[#F4F1EC]'
                  }`}
                >
                  0{idx + 1} · {proj.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expandable Cinematic Reels Accordion */}
      <div className="motion-accordion mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-5 pb-24 sm:gap-4 sm:px-8 sm:pb-32 md:px-12">
        {PROJECTS.map((project, index) => {
          const isOpen = openId === project.id;
          return (
            <article
              key={project.id}
              id={`reel-${project.id}`}
              className={`motion-accordion-item group relative w-full scroll-mt-24 overflow-hidden border transition-[height,border-color,background-color] duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isOpen
                  ? 'h-[min(88svh,720px)] border-[#B89F80]/50 sm:h-[78svh] sm:max-h-[780px] sm:min-h-[580px]'
                  : 'h-[108px] border-[#F4F1EC]/10 bg-[#121214] hover:border-[#B89F80]/60 sm:h-[132px] md:h-[148px]'
              }`}
            >
              {/* Video Layer (click target) */}
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={
                  isOpen
                    ? `${project.name} — open full project dossier`
                    : `Expand ${project.name} reel`
                }
                data-cursor={isOpen ? 'VIEW DOSSIER' : 'EXPAND'}
                onClick={() => handleCardClick(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
                className="absolute inset-0 h-full w-full cursor-pointer outline-none"
              >
                <ReelVideo
                  asset={project.video}
                  forceActive={isOpen}
                  showFrameTicks={isOpen}
                  className="absolute inset-0 h-full w-full"
                  videoClassName={`transition-transform duration-[1400ms] ease-out ${
                    isOpen ? 'scale-100' : 'scale-110 group-hover:scale-105'
                  }`}
                  overlayClassName={
                    isOpen
                      ? 'bg-gradient-to-t from-[#09090B] via-[#09090B]/35 to-[#09090B]/45'
                      : 'bg-gradient-to-r from-[#09090B] via-[#09090B]/70 to-[#09090B]/20'
                  }
                />
              </div>

              {/* Top Meta Strip */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[1600px] items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6 md:px-12">
                <span className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#B89F80] uppercase sm:text-[11px]">
                  <span className="text-[#F4F1EC]/60">0{index + 1}</span>
                  <span className="h-[1px] w-5 bg-[#B89F80]/60 sm:w-7" />
                  {project.category}
                </span>
                <span className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#F4F1EC]/75 uppercase">
                  <Play className="h-3 w-3 fill-[#B89F80] text-[#B89F80]" />
                  <span className="hidden sm:inline">
                    {isOpen ? 'NOW PLAYING — OPEN DOSSIER' : 'CINEMATIC REEL'}
                  </span>
                </span>
              </div>

              {/* Collapsed State — Video Title & Expand Prompt */}
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1600px] items-end justify-between gap-4 px-5 pb-5 transition-all duration-500 sm:px-8 sm:pb-7 md:px-12 ${
                  isOpen
                    ? 'translate-y-3 opacity-0'
                    : 'translate-y-0 opacity-100 delay-200'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6">
                  <h3 className="font-display min-w-0 text-xl font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-4xl md:text-5xl">
                    {project.name}
                  </h3>
                  <span className="font-mono-tech hidden shrink-0 items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#F4F1EC]/60 uppercase lg:inline-flex">
                    <MapPin className="h-3 w-3 text-[#B89F80]" />
                    {project.location}
                  </span>
                </div>
                <span className="flex shrink-0 items-center gap-2 border border-[#F4F1EC]/25 bg-[#09090B]/55 p-2.5 backdrop-blur-sm sm:px-4 sm:py-2.5">
                  <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[#F4F1EC] uppercase sm:inline">
                    Expand
                  </span>
                  <Plus className="h-3.5 w-3.5 text-[#B89F80]" />
                </span>
              </div>

              {/* Expanded State — Full Editorial Info */}
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[1600px] px-5 pb-6 transition-all duration-700 sm:px-8 sm:pb-10 md:px-12 ${
                  isOpen
                    ? 'visible translate-y-0 opacity-100 delay-200'
                    : 'invisible translate-y-6 opacity-0'
                }`}
              >
                <div className="flex flex-col justify-between gap-6 border-t border-[#F4F1EC]/15 pt-5 sm:pt-6 lg:flex-row lg:items-end">
                  <div className="max-w-3xl space-y-2.5 sm:space-y-3">
                    <p className="font-mono-tech flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] tracking-[0.22em] text-[#F4F1EC]/75 uppercase sm:text-[11px]">
                      <MapPin className="h-3.5 w-3.5 text-[#B89F80]" />
                      {project.location}
                      <span className="text-[#F4F1EC]/30">/</span>
                      {project.year}
                    </p>
                    <h3 className="font-display text-[clamp(1.5rem,7.2vw,1.875rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-5xl md:text-6xl lg:text-7xl">
                      {project.name}
                    </h3>
                    <p className="max-w-xl text-sm leading-relaxed text-[#F4F1EC]/80 sm:text-base">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className={`inline-flex items-center gap-3 border border-[#F4F1EC]/30 bg-[#09090B]/60 px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#F4F1EC] uppercase backdrop-blur-sm transition-all duration-300 group-hover:border-[#B89F80] group-hover:bg-[#B89F80] group-hover:text-[#09090B] ${
                        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
