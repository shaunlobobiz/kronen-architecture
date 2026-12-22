import React, { useEffect, useRef, useState } from 'react';
import { VideoAsset } from '../data/architectureData';

interface ReelVideoProps {
  asset: VideoAsset;
  className?: string;
  videoClassName?: string;
  priority?: boolean;
  showFrameTicks?: boolean;
  reelLabel?: string;
  overlayClassName?: string;
  forceActive?: boolean;
}

export const ReelVideo: React.FC<ReelVideoProps> = ({
  asset,
  className = '',
  videoClassName = '',
  priority = false,
  showFrameTicks = false,
  reelLabel,
  overlayClassName = '',
  forceActive = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobilePortrait, setIsMobilePortrait] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(priority || forceActive);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  // Detect portrait mobile viewport to serve vertical Reels where available
  useEffect(() => {
    const checkViewport = () => {
      const mobile = window.innerWidth < 768 || window.innerHeight > window.innerWidth * 1.15;
      setIsMobilePortrait(mobile);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const activeSrc = isMobilePortrait && asset.portrait ? asset.portrait : asset.landscape;
  const activePoster = isMobilePortrait && asset.posterPortrait ? asset.posterPortrait : asset.poster;

  // Observe intersection to lazily load and play/pause offscreen videos for 60fps performance
  useEffect(() => {
    if (priority || forceActive) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [priority, forceActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (inView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback: video stays on poster gracefully
        });
      }
    } else {
      video.pause();
    }
  }, [inView, activeSrc, hasError]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#0E0E10] ${className}`}>
      {/* Fallback / Poster Layer with slow architectural Ken Burns motion */}
      <img
        src={activePoster}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          isReady && !hasError ? 'opacity-0' : 'opacity-100 animate-ken-burns'
        } ${videoClassName}`}
      />

      {/* Primary Video Layer */}
      {!hasError && (
        <video
          ref={videoRef}
          key={activeSrc}
          src={inView || priority ? activeSrc : undefined}
          poster={activePoster}
          muted
          loop
          playsInline
          autoPlay={priority || forceActive}
          preload={priority ? 'auto' : 'metadata'}
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isReady ? 'opacity-100' : 'opacity-0'
          } ${videoClassName}`}
        />
      )}

      {/* Optional cinematic overlay */}
      {overlayClassName && <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />}

      {/* Subtle architectural Reel corner framing */}
      {showFrameTicks && (
        <div className="pointer-events-none absolute inset-4 z-10 hidden sm:block">
          <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-[#F4F1EC]/30" />
          <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-[#F4F1EC]/30" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#F4F1EC]/30" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#F4F1EC]/30" />
          {reelLabel && (
            <div className="font-mono-tech absolute right-3 top-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#F4F1EC]/65 uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B89F80]" />
              {reelLabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
