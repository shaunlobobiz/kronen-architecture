import React from 'react';
import { INTERIOR_VIDEOS } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

export const InteriorSection: React.FC = () => {
  return (
    <section className="relative w-full border-t border-[#F4F1EC]/10 bg-[#0E0E10] py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 md:px-12">
        {/* Compact Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
                07 / 08 — COMPLEMENTARY ATELIER
              </span>
              <span className="h-[1px] w-10 bg-[#B89F80]/50" />
            </div>
            <h2 className="font-display text-3xl font-bold leading-none tracking-[-0.02em] text-[#F4F1EC] uppercase sm:text-4xl md:text-5xl">
              ARCHITECTURAL{' '}
              <span className="font-serif-editorial font-normal italic text-[#B89F80]">
                INTERIORS.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#8C8881] sm:text-sm">
            Extending structural honesty inward. When commissioned alongside our architecture and build teams, we curate raw stone, custom millwork, and daylight calibration as one continuous spatial gesture.
          </p>
        </div>

        {/* Asymmetric 3-Reel Showcase */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#121214] lg:col-span-5 lg:aspect-[16/11]">
            <ReelVideo
              asset={INTERIOR_VIDEOS.atrium}
              showFrameTicks
              reelLabel="VOLUME // DOUBLE HEIGHT"
              className="h-full w-full"
              overlayClassName="bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 z-20">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                Spatial Continuity
              </p>
              <p className="font-display text-base font-semibold text-[#F4F1EC] uppercase">
                Monolithic Volumes
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden bg-[#121214] lg:col-span-3 lg:aspect-auto">
            <ReelVideo
              asset={INTERIOR_VIDEOS.staircase}
              showFrameTicks
              reelLabel="STONE // STAIR"
              className="h-full w-full"
              overlayClassName="bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 z-20">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                Tactile Craft
              </p>
              <p className="font-display text-base font-semibold text-[#F4F1EC] uppercase">
                Sculpted Stonework
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden bg-[#121214] sm:col-span-2 lg:col-span-4 lg:aspect-auto">
            <ReelVideo
              asset={INTERIOR_VIDEOS.skylight}
              showFrameTicks
              reelLabel="LIGHT // APERTURE"
              className="h-full w-full"
              overlayClassName="bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 z-20">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                Daylight Engineering
              </p>
              <p className="font-display text-base font-semibold text-[#F4F1EC] uppercase">
                Calibrated Apertures
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
