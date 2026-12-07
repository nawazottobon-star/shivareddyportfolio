"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export interface PressClipping {
  id: string;
  outlet: string;
  date: string;
  headline: string;
  summary: string;
  url: string;
  imageUrl?: string;
  imagePosition?: string;
  cardTheme: string;
  tiltClass: string;
}

const PRESS_CLIPPINGS: PressClipping[] = [
  {
    id: "eenadu-ward30",
    outlet: "Eenadu",
    date: "Nov 2026 • Anantapur",
    headline:
      "30వ డివిజన్ (హమాలీ కాలనీ) రీపోలింగ్ & వైకాపా కార్పొరేటర్ అభ్యర్థి వెన్నం శివారెడ్డి ఆందోళన",
    summary:
      "Reported on Booth 30/3 polling irregularities in Anantapur Ward 30, where YSRCP corporator candidate Vennam Siva Reddy protested and the State Election Commission ordered a repoll.",
    url: "https://www.eenadu.net/telugu-news/districts/anantapur-news/1/126199193",
    cardTheme: "bg-[#11223a] text-white",
    tiltClass: "-rotate-2",
  },
  {
    id: "hans-india-press",
    outlet: "The Hans India",
    date: "Jul 2026 • Andhra Pradesh",
    headline: "YSRCP warns of agitations over unpaid Rs 120-cr input subsidy",
    summary:
      "Named Vennam Shiva Reddy among leaders present at the Ananthapuramu press conference (pictured on the left alongside Anantha Venkatarami Reddy).",
    url: "https://www.thehansindia.com/andhra-pradesh/ysrcp-warns-of-agitations-over-unpaid-rs-120-cr-input-subsidy-1094943",
    imageUrl: "/images/ysrcp-press.jpg",
    imagePosition: "object-[12%_25%]",
    cardTheme: "bg-[#0f3327] text-white",
    tiltClass: "rotate-2",
  },
  {
    id: "sakshi-oath",
    outlet: "Sakshi",
    date: "2026 • Ananthapuramu",
    headline:
      "కాపలాదారులుగా ఉంటాం — రాష్ట్ర సంయుక్త కార్యదర్శి వెన్నం శివారెడ్డి & కార్పొరేటర్ల సమావేశం",
    summary:
      "Featured YSRCP State Joint Secretary Vennam Siva Reddy in Anantapur Municipal Corporation coordination coverage alongside newly elected corporators.",
    url: "https://www.sakshi.com/telugu-news/ananthapur/2968299",
    imageUrl: "/images/ward30-oath.jpg",
    imagePosition: "object-[60%_18%]",
    cardTheme: "bg-[#172536] text-white",
    tiltClass: "-rotate-1",
  },
  {
    id: "atp-pulse-campaign",
    outlet: "Mana ATP Pulse",
    date: "2026 • Ward 30 Campaign",
    headline:
      "అనంతపురం 30వ డివిజన్‌లో వైసీపీ ప్రచార జోరు — వెన్నం శివరామిరెడ్డి (MCA, NRI)",
    summary:
      "Covered Ward 30 door-to-door election campaigning featuring Vennam Sivarami Reddy (listed as MCA, NRI) in Anantapur Municipal Corporation.",
    url: "https://www.youtube.com/watch?v=s0-q8r6IGdM",
    imageUrl: "/images/campaign-ward30.jpg",
    imagePosition: "object-center",
    cardTheme: "bg-[#0f2f2b] text-white",
    tiltClass: "rotate-2",
  },
  {
    id: "atp-pulse-repoll",
    outlet: "Mana ATP Pulse",
    date: "Nov 2026 • Media Byte",
    headline:
      "30వ డివిజన్‌లో రీపోలింగ్ జరపాలని వైసీపీ అభ్యర్థి వెన్నం శివరామిరెడ్డి డిమాండ్",
    summary:
      "Featured Vennam Sivarami Reddy addressing news channels outside the Ward 30 polling booth demanding fair repolling.",
    url: "https://www.youtube.com/watch?v=5EDzzFp7i8E",
    imageUrl: "/images/repoll-media.jpg",
    imagePosition: "object-center",
    cardTheme: "bg-[#1c2339] text-white",
    tiltClass: "-rotate-2",
  },
  {
    id: "sakshi-jcs",
    outlet: "Sakshi",
    date: "Jan 2025 • Ananthapuramu",
    headline:
      "పార్టీ బలోపేతానికి కృషి చేయాలి — జేసీఎస్ జిల్లా కో ఆర్డినేటర్ వెన్నం శివరామిరెడ్డి",
    summary:
      "Cited JCS District Coordinator Vennam Sivarami Reddy among Anantapur district leaders strengthening grassroots party organization.",
    url: "https://www.sakshi.com/telugu-news/ananthapur/2312671",
    cardTheme: "bg-[#10342e] text-white",
    tiltClass: "rotate-1",
  },
  {
    id: "mycorporator-result",
    outlet: "MyCorporator",
    date: "2026 Election Record",
    headline:
      "Ward 30 Winner: Vennam Sivarami Reddy (YSRCP) — 1,023 Votes (51.2%)",
    summary:
      "Official candidate tally recording 1,023 votes for Vennam Sivarami Reddy over C. Ashok Reddy (927 votes) and Kutagula Anil Kumar (29 votes).",
    url: "https://www.mycorporator.in/ap/2026/candidates/anantapur-municipal-corporation/ward-30",
    cardTheme: "bg-[#13263d] text-white",
    tiltClass: "-rotate-1",
  },
];

export default function PressClippings() {
  const [activeClip, setActiveClip] = useState<PressClipping | null>(null);

  return (
    <div className="mt-16" id="press-clippings">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-6"
      >
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-[-0.03em] mb-3">
          Press &amp;{" "}
          <span className="text-zinc-500 font-light italic">
            Paper Clippings
          </span>
        </h3>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
          Published Telugu and English coverage of Vennam Sivarami Reddy.
          Hover to inspect, or click any clipping to read in full.
        </p>
      </motion.div>

      {/* Hanging Thread Marquee (continues scrolling even while hovering cards) */}
      <div className="relative -mx-4 md:-mx-12 overflow-x-clip pt-8 pb-10 sm:pt-10 sm:pb-12">
        {/* Left & Right edge darkness fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 md:w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-30" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 md:w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-30" />

        <div className="flex w-max animate-clippings-marquee">
          {[...PRESS_CLIPPINGS, ...PRESS_CLIPPINGS].map((clip, index) => (
            <div
              key={`${clip.id}-${index}`}
              className="relative w-[230px] sm:w-[300px] shrink-0 px-3 sm:px-4 pt-6 md:hover:z-40"
            >
              {/* Smooth C1-continuous catenary thread peaking at each clothespin */}
              <svg
                viewBox="0 0 300 28"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-0 left-0 w-full h-7 z-0"
              >
                <path
                  d="M 0 20 Q 75 19 150 8 Q 225 19 300 20"
                  fill="none"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Hanging Clothespin / Clip */}
              <div className="pointer-events-none absolute top-[1px] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <div className="w-3 h-5 rounded-t-sm rounded-b-[2px] bg-gradient-to-b from-zinc-300 to-zinc-500 border border-zinc-700 shadow-md" />
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 -mt-2 border border-zinc-400" />
              </div>

              {/* Paper Clipping Card: maximizes smoothly on desktop hover while track keeps moving */}
              <button
                type="button"
                onClick={() => setActiveClip(clip)}
                className={`group relative w-full text-left cursor-pointer bg-[#f5f3ee] p-1.5 sm:p-2 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-300 ease-out transform-gpu ${clip.tiltClass} md:hover:rotate-0 md:hover:scale-[1.18] md:hover:-translate-y-2 focus:outline-none`}
              >
                <div
                  className={`${clip.cardTheme} p-3.5 sm:p-4 h-[295px] sm:h-[340px] flex flex-col justify-between rounded-[2px] relative overflow-hidden`}
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/65 mb-2">
                      {clip.date}
                    </p>
                    <h4 className="text-xs sm:text-sm font-bold leading-snug text-white mb-2 sm:mb-2.5 line-clamp-3">
                      {clip.headline}
                    </h4>
                    <p className="text-[11px] sm:text-xs leading-relaxed text-white/80 line-clamp-4">
                      {clip.summary}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 sm:pt-3 border-t border-white/15 flex items-end justify-between gap-2 sm:gap-3">
                    <div>
                      <span className="text-[11px] sm:text-xs font-bold tracking-wide text-emerald-300 block">
                        {clip.outlet}
                      </span>
                      <span className="text-[10px] text-white/55">
                        Tap to read
                      </span>
                    </div>

                    {clip.imageUrl && (
                      <div className="w-16 h-12 sm:w-20 sm:h-14 rounded-sm overflow-hidden border border-white/30 shrink-0 bg-black">
                        <img
                          src={clip.imageUrl}
                          alt={clip.outlet}
                          className={`w-full h-full object-cover ${
                            clip.imagePosition ?? "object-top"
                          }`}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Large Card Modal on Explicit Click */}
      <AnimatePresence>
        {activeClip && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveClip(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative z-10 w-full max-w-2xl bg-[#f5f3ee] p-2 sm:p-3 rounded-md shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveClip(null)}
                aria-label="Close clipping"
                className="absolute top-3 right-3 sm:-top-4 sm:-right-4 z-20 w-9 h-9 rounded-full bg-[#111] border border-white/25 text-white hover:bg-black flex items-center justify-center shadow-lg cursor-pointer"
              >
                ✕
              </button>

              <div
                className={`${activeClip.cardTheme} p-5 sm:p-7 md:p-10 rounded-sm flex flex-col gap-5 sm:gap-6 max-h-[85dvh] overflow-y-auto`}
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 sm:pb-4 pr-8 sm:pr-0">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">
                    {activeClip.outlet}
                  </span>
                  <span className="text-[11px] sm:text-xs text-white/70">
                    {activeClip.date}
                  </span>
                </div>

                {activeClip.imageUrl && (
                  <div className="w-full h-48 sm:h-64 md:h-80 rounded-sm overflow-hidden border border-white/20 bg-black">
                    <img
                      src={activeClip.imageUrl}
                      alt={activeClip.headline}
                      className={`w-full h-full object-cover ${
                        activeClip.imagePosition ?? "object-top"
                      }`}
                    />
                  </div>
                )}

                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-white leading-snug mb-4">
                    {activeClip.headline}
                  </h4>
                  <p className="text-sm md:text-base text-white/85 leading-relaxed">
                    {activeClip.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex justify-end">
                  <a
                    href={activeClip.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-white text-black text-sm font-bold hover:bg-gray-200 transition-colors"
                  >
                    Read Original Report <span>↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
