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
  const shouldPlayRef = useRef<boolean>(priority || forceActive);
  const [isMobilePortrait, setIsMobilePortrait] = useState<boolean>(false);
  // nearView controls loading (prefetch slightly ahead of the viewport)
  const [nearView, setNearView] = useState<boolean>(priority || forceActive);
  // isVisible controls playback (only decode videos that are actually on screen)
  const [isVisible, setIsVisible] = useState<boolean>(priority || forceActive);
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

  // Lazy load near the viewport, but only play when actually visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearView(true);
      setIsVisible(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setNearView(true);
          else if (entry.boundingClientRect.top > 0 || entry.boundingClientRect.bottom < 0) {
            setNearView(false);
          }
        });
      },
      { rootMargin: '250px 0px' }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.01 }
    );

    loadObserver.observe(el);
    playObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  const shouldPlay = isVisible && (nearView || priority || forceActive);
  shouldPlayRef.current = shouldPlay;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback: video stays on poster gracefully
        });
      }
    } else {
      video.pause();
    }
  }, [shouldPlay, activeSrc, hasError]);

  // Pause when tab is hidden, resume only if still in view
  useEffect(() => {
    const onVisibilityChange = () => {
      const video = videoRef.current;
      if (!video || hasError) return;
      if (document.hidden) {
        video.pause();
      } else if (shouldPlayRef.current) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [hasError]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#0E0E10] ${className}`}>
      {/* Fallback / Poster Layer with slow architectural Ken Burns motion */}
      <img
        src={activePoster}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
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
          src={nearView || priority || forceActive ? activeSrc : undefined}
          poster={activePoster}
          muted
          loop
          playsInline
          autoPlay={priority || forceActive}
          preload={priority ? 'auto' : 'metadata'}
          onCanPlay={() => setIsReady(true)}
          onLoadedData={() => setIsReady(true)}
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
