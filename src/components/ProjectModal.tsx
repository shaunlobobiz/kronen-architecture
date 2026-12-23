import React, { useEffect } from 'react';
import { X, ArrowUpRight, MapPin, Layers, ShieldCheck } from 'lucide-react';
import { ProjectItem } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onInquire }) => {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} architectural dossier`}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#09090B]/92 backdrop-blur-md sm:items-center sm:p-6 md:p-10"
    >
      <div className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-y-auto border border-[#F4F1EC]/15 bg-[#121214] shadow-2xl">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#F4F1EC]/10 bg-[#121214]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.22em] text-[#B89F80] uppercase">
              {project.code}
            </span>
            <span className="text-[#F4F1EC]/20">/</span>
            <span className="font-mono-tech text-xs tracking-[0.18em] text-[#8C8881] uppercase">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="flex h-11 w-11 items-center justify-center border border-[#F4F1EC]/20 text-[#F4F1EC] transition-colors hover:border-[#B89F80] hover:text-[#B89F80] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero Video */}
        <div className="relative aspect-[4/3] w-full bg-[#09090B] sm:aspect-[16/9]">
          <ReelVideo
            asset={project.video}
            forceActive
            showFrameTicks
            reelLabel={`DOSSIER // ${project.name}`}
            className="h-full w-full"
            overlayClassName="bg-gradient-to-t from-[#121214] via-transparent to-transparent"
          />
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
            <p className="font-mono-tech mb-1 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#B89F80] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              {project.location} · {project.year}
            </p>
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#F4F1EC] uppercase sm:text-5xl">
              {project.name}
            </h3>
          </div>
        </div>

        {/* Technical Dossier Body */}
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#B89F80] uppercase">
              ARCHITECTURAL &amp; STRUCTURAL NARRATIVE
            </p>
            <p className="text-base leading-relaxed text-[#F4F1EC] sm:text-lg">
              {project.shortDescription}
            </p>
            <p className="text-sm leading-relaxed text-[#8C8881] sm:text-base">
              {project.architecturalNarrative}
            </p>
          </div>

          <div className="space-y-5 border-t border-[#F4F1EC]/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#8C8881] uppercase">
                <Layers className="h-3.5 w-3.5 text-[#B89F80]" />
                Structural System
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F1EC]">{project.structuralSystem}</p>
            </div>

            <div>
              <p className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#8C8881] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B89F80]" />
                Primary Materials
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F1EC]">{project.primaryMaterials}</p>
            </div>

            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8C8881] uppercase">
                Delivery Scope
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F1EC]">{project.scope}</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(project.name);
                }}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#B89F80] px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#09090B] uppercase transition-colors hover:bg-[#F4F1EC]"
              >
                Request Consultation for Similar Build
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
