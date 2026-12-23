import React, { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Mail } from 'lucide-react';
import { PROJECTS } from '../data/architectureData';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { index: '01', label: 'Home', href: '#home', sub: 'Opening Architectural Film' },
  { index: '02', label: 'About', href: '#about', sub: 'Vision Into Structure' },
  { index: '03', label: 'Projects', href: '#projects', sub: 'Selected Built Landmarks' },
  { index: '04', label: 'Services', href: '#services', sub: 'Architecture · Engineering · Build' },
  { index: '05', label: 'Our Process', href: '#process', sub: '01 Concept to 05 Delivery' },
  { index: '06', label: 'Contact', href: '#contact', sub: 'Commission a New Structure' },
];

export const Navbar: React.FC<NavbarProps> = ({ onStartProject }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 280);
    }
  };

  const previewProject = PROJECTS[hoveredIdx % PROJECTS.length];

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled && !menuOpen
            ? 'border-b border-[#F4F1EC]/10 bg-[#09090B]/80 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#09090B]/75 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 md:px-12">
          {/* Brand Logo Left */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            data-cursor="HOME"
            className="group flex min-h-[44px] items-center gap-3 focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center border border-[#F4F1EC]/25 transition-colors duration-300 group-hover:border-[#B89F80]">
              <span className="h-2.5 w-2.5 bg-[#B89F80] transition-transform duration-300 group-hover:scale-75" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base font-bold tracking-[0.26em] text-[#F4F1EC] uppercase sm:text-lg">
                KRONEN
              </span>
              <span className="font-mono-tech hidden text-[9px] tracking-[0.2em] text-[#8C8881] uppercase sm:block">
                ARCH · ENG · CONST
              </span>
            </div>
          </a>

          {/* Right Controls: CTA + Menu Button */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onStartProject}
              data-cursor="INQUIRE"
              className="hidden items-center gap-2 border border-[#F4F1EC]/20 bg-[#F4F1EC]/5 px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#F4F1EC] uppercase transition-all duration-300 hover:border-[#B89F80] hover:bg-[#B89F80] hover:text-[#09090B] md:inline-flex"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
              className="group flex min-h-[44px] items-center gap-3 py-2 pr-1 text-[#F4F1EC] focus:outline-none"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase transition-colors group-hover:text-[#B89F80]">
                {menuOpen ? 'CLOSE' : 'MENU'}
              </span>
              <span className="relative flex h-5 w-7 flex-col items-end justify-center gap-1.5">
                <span
                  className={`h-[1.5px] bg-[#F4F1EC] transition-all duration-400 ${
                    menuOpen ? 'w-6 translate-y-[3.75px] rotate-45 bg-[#B89F80]' : 'w-7 group-hover:w-5'
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[#F4F1EC] transition-all duration-400 ${
                    menuOpen ? 'w-6 -translate-y-[3.75px] -rotate-45 bg-[#B89F80]' : 'w-4 group-hover:w-7'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Luxury Overlay Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#09090B] transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          menuOpen
            ? 'pointer-events-auto opacity-100 [clip-path:inset(0_0_0%_0)]'
            : 'pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto flex min-h-full w-full max-w-[1600px] flex-col justify-between px-5 pb-8 pt-24 sm:px-8 md:px-12 md:pb-12 md:pt-32">
          <div className="grid flex-1 items-center gap-10 lg:grid-cols-12">
            {/* Navigation Links */}
            <nav className="lg:col-span-7" aria-label="Primary Navigation">
              <ul className="divide-y divide-[#F4F1EC]/10 border-y border-[#F4F1EC]/10">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      data-cursor="GO"
                      className="group flex items-center justify-between py-3.5 transition-all duration-300 sm:py-4 md:py-5"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#B89F80]">
                          {item.index}
                        </span>
                        <span className="font-display text-2xl font-bold tracking-tight text-[#F4F1EC] uppercase transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#B89F80] sm:text-4xl md:text-5xl">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech hidden text-[10px] tracking-[0.2em] text-[#8C8881] uppercase md:block">
                          {item.sub}
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-[#8C8881] transition-all duration-300 group-hover:rotate-45 group-hover:text-[#B89F80]" />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop Live Architectural Preview Panel */}
            <div className="hidden flex-col justify-between border border-[#F4F1EC]/10 bg-[#121214] p-6 lg:col-span-5 lg:flex">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#B89F80] uppercase">
                  REEL PREVIEW // {previewProject.code}
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                  {previewProject.location}
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090B]">
                <img
                  key={previewProject.id}
                  src={previewProject.video.poster}
                  alt={previewProject.name}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                      {previewProject.category}
                    </p>
                    <p className="font-display text-xl font-bold tracking-tight text-[#F4F1EC]">
                      {previewProject.name}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F4F1EC]/10 pt-5">
                <p className="max-w-xs text-xs leading-relaxed text-[#8C8881]">
                  Private consultations for bespoke residences, commercial towers, and structural design-build commissions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onStartProject();
                  }}
                  className="bg-[#B89F80] px-4 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#09090B] uppercase transition-colors hover:bg-[#F4F1EC]"
                >
                  Book Consult
                </button>
              </div>
            </div>
          </div>

          {/* Menu Footer */}
          <div className="mt-6 flex flex-col gap-4 border-t border-[#F4F1EC]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="https://wa.me/15550192834"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 py-2 text-xs tracking-[0.16em] text-[#F4F1EC] uppercase transition-colors hover:text-[#B89F80]"
              >
                <MessageCircle className="h-4 w-4 text-[#B89F80]" />
                WhatsApp Direct
              </a>
              <a
                href="mailto:commissions@kronen-studio.com"
                className="inline-flex min-h-[44px] items-center gap-2 py-2 text-xs tracking-[0.16em] text-[#F4F1EC] uppercase transition-colors hover:text-[#B89F80]"
              >
                <Mail className="h-4 w-4 text-[#B89F80]" />
                commissions@kronen-studio.com
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartProject();
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#F4F1EC] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#09090B] uppercase transition-colors hover:bg-[#B89F80] sm:hidden"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[#8C8881] uppercase sm:block">
              ZURICH · LOS ANGELES · FRANKFURT
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
