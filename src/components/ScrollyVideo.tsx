"use client";

import {
  useScroll,
  useSpring,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion";
import { useRef, useCallback, useEffect, ReactNode } from "react";

interface ScrollyVideoProps {
  src: string;
  children?: (progress: MotionValue<number>) => ReactNode;
}

export default function ScrollyVideo({ src, children }: ScrollyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef<number>(0);
  const unlockedRef = useRef<boolean>(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const springScroll = useSpring(scrollYProgress, {
    damping: 38,
    stiffness: 280,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const flushSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration || video.readyState < 1) return;
    if (video.seeking) return;

    const target = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    if (Math.abs(video.currentTime - target) > 0.004) {
      video.currentTime = target;
    }
  }, []);

  // Unlock video decoding on iOS Safari / mobile browsers on first touch
  useEffect(() => {
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
    }

    const unlockMobileVideo = () => {
      const video = videoRef.current;
      if (!video || unlockedRef.current) return;
      unlockedRef.current = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            video.pause();
            flushSeek();
          })
          .catch(() => {
            unlockedRef.current = false;
          });
      }
    };

    window.addEventListener("touchstart", unlockMobileVideo, {
      passive: true,
      once: true,
    });
    return () => window.removeEventListener("touchstart", unlockMobileVideo);
  }, [flushSeek]);

  useMotionValueEvent(springScroll, "change", (latest) => {
    const video = videoRef.current;
    if (!video || !video.duration || video.readyState < 1) return;

    targetTimeRef.current = latest * video.duration;
    flushSeek();
  });

  return (
    <div ref={containerRef} className="relative h-[300vh] md:h-[400vh]">
      <div className="sticky top-0 h-dvh md:h-screen w-full overflow-hidden bg-[#0a0a0a]">
        <video
          ref={videoRef}
          src={src}
          onSeeked={flushSeek}
          className="h-full w-full object-cover object-top"
          muted
          playsInline
          preload="auto"
        />

        {/* Taller bottom scrim on mobile for crisp contrast over shirt/shawl; desktop unchanged */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 md:h-32 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 md:via-transparent to-transparent" />

        {children && children(springScroll)}
      </div>
    </div>
  );
}
