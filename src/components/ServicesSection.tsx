import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

interface ServicesSectionProps {
  onStartProject: (discipline?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onStartProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative w-full border-t border-[#F4F1EC]/10 bg-[#09090B] py-20 sm:py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#F4F1EC]/10 pb-10 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
                04 / 08 — CAPABILITIES
              </span>
              <span className="h-[1px] w-12 bg-[#B89F80]/50" />
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-6xl md:text-7xl">
              WHAT WE{' '}
              <span className="font-serif-editorial font-normal italic text-[#B89F80]">
                EXECUTE.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8C8881] sm:text-base">
            Six integrated disciplines led by architects, structural engineers, and master builders—delivering complete accountability from concept to structural handover.
          </p>
        </div>

        {/* Interactive Split: Discipline Index Left + Live Reel Stage Right */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mobile / Tablet Top Reel Stage */}
          <div className="lg:hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F4F1EC]/15 bg-[#121214]">
              <ReelVideo
                key={activeService.id}
                asset={activeService.video}
                forceActive
                showFrameTicks
                reelLabel={`${activeService.index} // ${activeService.title}`}
                className="h-full w-full"
                overlayClassName="bg-gradient-to-t from-[#09090B]/85 via-transparent to-[#09090B]/30"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                  {activeService.tag}
                </span>
                <p className="font-display text-xl font-bold text-[#F4F1EC] uppercase">
                  {activeService.title}
                </p>
              </div>
            </div>
          </div>

          {/* Left: 6 Capability Rows */}
          <div className="divide-y divide-[#F4F1EC]/10 border-y border-[#F4F1EC]/10 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="FOCUS"
                  className={`group cursor-pointer py-6 transition-colors duration-300 sm:py-7 ${
                    isActive ? 'bg-[#121214]/70 px-4 sm:px-6' : 'hover:bg-[#121214]/35 sm:px-3'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono-tech text-xs tracking-[0.22em] transition-colors ${
                          isActive ? 'text-[#B89F80]' : 'text-[#8C8881]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3
                            className={`font-display text-2xl font-bold tracking-tight uppercase transition-colors sm:text-3xl ${
                              isActive ? 'text-[#F4F1EC]' : 'text-[#F4F1EC]/75 group-hover:text-[#F4F1EC]'
                            }`}
                          >
                            {service.title}
                          </h3>
                          {service.secondary && (
                            <span className="font-mono-tech border border-[#B89F80]/30 px-2 py-0.5 text-[9px] tracking-[0.2em] text-[#B89F80] uppercase">
                              Secondary Atelier
                            </span>
                          )}
                        </div>

                        <div
                          className={`grid transition-all duration-500 ${
                            isActive ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-xl text-sm leading-relaxed text-[#8C8881]">
                              {service.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {service.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="font-mono-tech border border-[#F4F1EC]/12 bg-[#09090B]/70 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#F4F1EC]/85 uppercase"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onStartProject(service.title);
                      }}
                      aria-label={`Inquire about ${service.title}`}
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? 'border-[#B89F80] bg-[#B89F80] text-[#09090B]'
                          : 'border-[#F4F1EC]/15 text-[#8C8881] group-hover:border-[#F4F1EC]/40 group-hover:text-[#F4F1EC]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Desktop Cinematic Video Stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 border border-[#F4F1EC]/15 bg-[#121214] p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#09090B]">
                <ReelVideo
                  key={activeService.id}
                  asset={activeService.video}
                  forceActive
                  showFrameTicks
                  reelLabel={`DISCIPLINE ${activeService.index}`}
                  className="h-full w-full"
                  overlayClassName="bg-gradient-to-t from-[#09090B]/90 via-transparent to-[#09090B]/25"
                />
                <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-20">
                  <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#B89F80] uppercase">
                    {activeService.tag}
                  </p>
                  <p className="font-display mt-1 text-2xl font-bold text-[#F4F1EC] uppercase">
                    {activeService.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#F4F1EC]/75">
                    {activeService.summary}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                  IN-HOUSE ENGINEERING &amp; FIELD TEAMS
                </span>
                <button
                  type="button"
                  onClick={() => onStartProject(activeService.title)}
                  className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase underline underline-offset-4 hover:text-[#F4F1EC]"
                >
                  Discuss Scope →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
