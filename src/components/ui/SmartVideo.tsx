import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { VIDEOS, MediaItem } from '../../data/media';
import { SmartImage } from './SmartImage';

interface SmartVideoProps {
  videoId?: string;
  filename?: string;
  posterFilename?: string;
  className?: string;
  videoClassName?: string;
  aspectRatio?: string;
  showToggleControl?: boolean;
  alt?: string;
  priority?: boolean;
}

export const SmartVideo: React.FC<SmartVideoProps> = ({
  videoId,
  filename,
  posterFilename,
  className = "",
  videoClassName = "",
  aspectRatio,
  showToggleControl = false,
  alt,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Manifest lookup
  let item: MediaItem | undefined;
  if (videoId && VIDEOS[videoId]) {
    item = VIDEOS[videoId];
  } else if (filename) {
    item = Object.values(VIDEOS).find((v) => v.filename === filename);
  }

  const resolvedFilename = item ? item.filename : (filename || "clip.mp4");
  const resolvedPoster = posterFilename || item?.posterFilename || "hero-01-mahakal-marg-morning.jpg";
  const resolvedAlt = alt || item?.altEn || "Simhastha Ujjain video clip";

  // Check data-saver and reduced motion
  const shouldAutoPlay = () => {
    if (typeof window === 'undefined') return true;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return false;
    const nav = navigator as unknown as { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return false;
    return true;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    // Pause when tab hidden
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        video.pause();
        setIsPlaying(false);
      } else if (!userPaused && shouldAutoPlay()) {
        video.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    // Pause when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPaused && shouldAutoPlay()) {
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      observer.disconnect();
    };
  }, [hasError, userPaused]);

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => {
        setIsPlaying(true);
        setUserPaused(false);
      }).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
      setUserPaused(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#FFF4DD] ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!hasError ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={`/images/${resolvedPoster}`}
          aria-label={resolvedAlt}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isPlaying ? 'opacity-100' : 'opacity-90'
          } ${videoClassName}`}
        >
          <source src={`/videos/${resolvedFilename}`} type="video/mp4" />
        </video>
      ) : (
        <SmartImage
          filename={resolvedPoster}
          alt={resolvedAlt}
          className="w-full h-full"
          imageClassName="object-cover"
        />
      )}

      {/* Accessible Pause / Play Control */}
      {showToggleControl && !hasError && (
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="absolute bottom-4 right-4 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#7A1F1F] shadow-soft border border-[#D4A017] backdrop-blur-md transition-all hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
      )}
    </div>
  );
};
