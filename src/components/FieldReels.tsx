"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface FieldReel {
  id: string;
  src: string;
  tag: string;
  title: string;
  caption: string;
}

const FIELD_REELS: FieldReel[] = [
  {
    id: "drainage-inspection",
    src: "/videos/drainage-inspection.mp4",
    tag: "Infrastructure",
    title: "Supervising Drainage Works",
    caption:
      "On-site inspection of drainage construction and site blueprints across Ward 30.",
  },
  {
    id: "annadanam-spandana",
    src: "/videos/annadanam-spandana.mp4",
    tag: "Charity Work",
    title: "Annadanam & Community Meals",
    caption:
      "Serving meals alongside Spandana Foundation and Anantha Venkatarami Reddy in Anantapur.",
  },
  {
    id: "door-to-door-outreach",
    src: "/videos/door-to-door-outreach.mp4",
    tag: "Citizen Connect",
    title: "Door-to-Door Outreach",
    caption:
      "Meeting families, elders, and residents directly at their doorsteps to assist with requests.",
  },
  {
    id: "public-grievance-walk",
    src: "/videos/public-grievance-walk.mp4",
    tag: "Field Work",
    title: "Street Grievance Walkthroughs",
    caption:
      "Walking through local streets with residents and collecting signed ward petitions.",
  },
  {
    id: "ward30-repoll-victory",
    src: "/videos/ward30-repoll-victory.mp4",
    tag: "Ward 30 Mandate",
    title: "Repoll & People's Victory",
    caption:
      "Standing firm through the Booth 3 repoll and thanking Ward 30 families after the win.",
  },
];

export default function FieldReels() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [expandedReel, setExpandedReel] = useState<FieldReel | null>(null);

  // Autoplay muted reels smoothly when section enters viewport; pause when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        Object.values(videoRefs.current).forEach((video) => {
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep DOM muted property synced with active unmuted reel (only one unmuted at a time)
  useEffect(() => {
    FIELD_REELS.forEach((reel) => {
      const video = videoRefs.current[reel.id];
      if (!video) return;
      const shouldMute = expandedReel ? true : unmutedId !== reel.id;
      video.muted = shouldMute;
    });
  }, [unmutedId, expandedReel]);

  const toggleMute = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setUnmutedId((prev) => {
      const next = prev === id ? null : id;
      const video = videoRefs.current[id];
      if (video) {
        video.muted = next !== id;
        if (video.paused) {
          video.play().catch(() => {});
        }
      }
      return next;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-20 px-4 md:px-12 overflow-hidden border-t border-white/10"
      id="ground-work"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.35em] text-zinc-400 mb-3">
              Ward 30 • Field Chronicles
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-white">
              On The{" "}
              <span className="text-zinc-500 font-light italic">Ground</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-md">
            Charity drives, drainage supervision, and everyday conversations with
            Anantapur residents. Tap the speaker icon on any video to unmute.
          </p>
        </motion.div>

        {/* Mobile: horizontal snap-scroll reels; Desktop (lg+): 5-up showcase */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FIELD_REELS.map((reel, idx) => {
            const isUnmuted = unmutedId === reel.id && !expandedReel;
            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => setExpandedReel(reel)}
                className="group relative w-[72vw] sm:w-[240px] lg:w-auto shrink-0 snap-center aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 cursor-pointer hover:border-white/25 transition-colors"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  src={reel.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />

                {/* Top & bottom subtle gradients */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

                {/* Top controls: category label + Mute/Unmute toggle */}
                <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-200 font-medium drop-shadow">
                    {reel.tag}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => toggleMute(reel.id, e)}
                    aria-label={
                      isUnmuted
                        ? `Mute ${reel.title}`
                        : `Unmute ${reel.title}`
                    }
                    title={isUnmuted ? "Mute audio" : "Unmute audio"}
                    className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer ${
                      isUnmuted
                        ? "bg-emerald-500/90 border-emerald-400 text-black"
                        : "bg-black/60 border-white/20 text-white hover:bg-black/80"
                    }`}
                  >
                    {isUnmuted ? <VolumeOnIcon /> : <VolumeOffIcon />}
                  </button>
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-4 z-10">
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug mb-1">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                    {reel.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Expanded Theater Modal */}
      <AnimatePresence>
        {expandedReel && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedReel(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative z-10 w-full max-w-sm bg-[#111] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setExpandedReel(null)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:bg-black flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>

              <div className="relative aspect-[9/16] max-h-[75dvh] w-full bg-black">
                <video
                  src={expandedReel.src}
                  autoPlay
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-4 sm:p-5 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-1">
                  {expandedReel.tag}
                </p>
                <h3 className="text-base font-bold text-white mb-1">
                  {expandedReel.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {expandedReel.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function VolumeOffIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" x2="16" y1="9" y2="15" />
      <line x1="16" x2="22" y1="9" y2="15" />
    </svg>
  );
}

function VolumeOnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}
