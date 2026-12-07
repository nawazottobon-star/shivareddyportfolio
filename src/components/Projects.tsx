"use client";

import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  animate,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import PressClippings from "@/components/PressClippings";

interface DossierChapter {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  metrics: { label: string; value: string }[];
  visualType: "photo" | "nri" | "ward30" | "affidavit";
  imageUrl?: string;
  imagePosition?: string;
  caption?: string;
}

const DOSSIER_CHAPTERS: DossierChapter[] = [
  {
    index: "01",
    title: "YSRCP & Grassroots Mobilization",
    subtitle: "State Joint Secretary & JCS District Coordinator",
    summary:
      "Built deep organizational roots across Anantapur within the Yuvajana Sramika Rythu Congress Party—coordinating JCS booth campaigns, public press briefings, and regional civic advocacy alongside district leadership.",
    metrics: [
      { label: "State Role", value: "YSRCP State Joint Secretary (Former)" },
      { label: "District Role", value: "JCS District Coordinator" },
      { label: "Base", value: "Ananthapuramu" },
    ],
    visualType: "photo",
    imageUrl: "/images/ysrcp-press.jpg",
    imagePosition: "object-[12%_25%]",
    caption: "Ananthapuramu YSRCP Press Meet — Vennam Sivarami Reddy (far left)",
  },
  {
    index: "02",
    title: "MCA, NRI & Enterprise IT Career",
    subtitle: "Bengaluru (2006–2014) & United States (2014–2018+)",
    summary:
      "After completing his MCA (2005) in Anantapur, he built a 12+ year enterprise IT career across PSI Data Systems, Dell International Services, and Wipro (Tech Lead) in Bengaluru before moving to the USA with Orian Engineers (CA), SRI Infotech (MA), and GM Financial in Dallas-Fort Worth (Sr. Oracle SOA Application Developer, joined Jan 2018) prior to returning home for public service.",
    metrics: [
      { label: "India (2006–2014)", value: "PSI Data, Dell Sr. Analyst, Wipro Tech Lead" },
      { label: "USA NRI (2014–2017)", value: "Orian Engineers (CA), SRI Infotech (MA)" },
      { label: "GM Financial (Jan 2018–)", value: "Sr. Oracle SOA Application Developer, TX" },
    ],
    visualType: "nri",
    imageUrl: "/images/it-nri-portrait.jpg",
    imagePosition: "object-[50%_38%]",
    caption: "Global IT & MCA Background — Vennam Sivarami Reddy",
  },
  {
    index: "03",
    title: "Kakkalapalle, Hamali Colony & Ward 30",
    subtitle: "Core Municipal Priorities",
    summary:
      "Representing Ward 30 (Unreserved) of the Anantapur Municipal Corporation—spanning Kakkalapalle (R) (OG) (Part), Hamali Colony, and adjoining neighborhoods with focus on core urban amenities.",
    metrics: [
      { label: "Division", value: "Ward 30 — Unreserved" },
      { label: "Key Localities", value: "Kakkalapalle & Hamali Colony" },
      { label: "Focus", value: "Water, Drainage, Roads & Lighting" },
    ],
    visualType: "ward30",
  },
  {
    index: "04",
    title: "Clean Public & Legal Standing",
    subtitle: "October 2026 Sworn Affidavit",
    summary:
      "Declared zero pending court cases, zero criminal convictions, and zero municipal or government dues in the official Anantapuramu Municipal Corporation election affidavit attested on October 17, 2026.",
    metrics: [
      { label: "Pending Cases", value: "0 (Nil)" },
      { label: "Convictions", value: "0 (Nil)" },
      { label: "Government Dues", value: "0 (Nil)" },
    ],
    visualType: "affidavit",
  },
];

const ELECTION_CANDIDATES = [
  {
    name: "Vennam Sivarami Reddy",
    party: "YSRCP",
    votes: 1023,
    barPercent: 100,
    note: "Winner • 51.2% Share • +96 Margin",
    isWinner: true,
  },
  {
    name: "C. Ashok Reddy",
    party: "BJP",
    votes: 927,
    barPercent: 90.6,
    note: "Runner-up",
    isWinner: false,
  },
  {
    name: "Kutagula Anil Kumar",
    party: "Independent",
    votes: 29,
    barPercent: 2.8,
    note: "Candidate",
    isWinner: false,
  },
];

function AnimatedVoteCount({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className="inline-block min-w-[2ch]">
      {display.toLocaleString("en-IN")}
    </span>
  );
}

function DossierCard({ chapter }: { chapter: DossierChapter }) {
  return (
    <div className="w-full lg:min-h-[560px] flex flex-col justify-between rounded-xl border border-white/10 bg-[#0e0e0e] overflow-hidden">
      {/* Uniform Top Visual Zone */}
      {chapter.visualType === "photo" && chapter.imageUrl && (
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-black border-b border-white/10 shrink-0">
          <img
            src={chapter.imageUrl}
            alt={chapter.title}
            className={`w-full h-full object-cover ${
              chapter.imagePosition ?? "object-center"
            }`}
          />
          {chapter.caption && (
            <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 py-2.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-300">
                {chapter.caption}
              </p>
            </div>
          )}
        </div>
      )}

      {chapter.visualType === "nri" && (
        <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black border-b border-white/10 shrink-0">
          {chapter.imageUrl && (
            <img
              src={chapter.imageUrl}
              alt={chapter.title}
              className={`w-full h-full object-cover ${
                chapter.imagePosition ?? "object-center"
              }`}
            />
          )}
          <div className="absolute inset-x-0 bottom-0 px-4 sm:px-5 py-3 bg-gradient-to-t from-black/95 via-black/80 to-transparent">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 items-center">
              {[
                { yr: "2005", label: "MCA (ATP)" },
                { yr: "2006–14", label: "Dell & Wipro" },
                { yr: "2014–18+", label: "USA (NRI)" },
                { yr: "2026", label: "Ward 30" },
              ].map((node) => (
                <div key={node.yr} className="border-l border-white/25 pl-2.5">
                  <span className="font-mono text-[10px] text-emerald-400 block">
                    {node.yr}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {node.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {chapter.visualType === "ward30" && (
        <div className="relative h-56 sm:h-72 p-5 sm:p-7 flex flex-col justify-center bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.15),transparent_60%)] border-b border-white/10 shrink-0">
          <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-400 mb-3 sm:mb-4">
            Division 30 Jurisdictional Scope
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {[
              "Kakkalapalle (R) (OG)",
              "Hamali Colony",
              "Water & Drainage",
              "Roads & Streetlights",
            ].map((area) => (
              <div
                key={area}
                className="border border-white/10 rounded-lg px-3 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-zinc-200 bg-white/[0.02]"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      )}

      {chapter.visualType === "affidavit" && (
        <div className="relative h-56 sm:h-72 p-5 sm:p-7 flex flex-col justify-center bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_60%)] border-b border-white/10 shrink-0">
          <p className="text-[11px] uppercase tracking-[0.25em] text-emerald-400 mb-3 sm:mb-4">
            Sworn Verification • 17 Oct 2026
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {[
              { num: "00", label: "Pending Cases" },
              { num: "00", label: "Convictions" },
              { num: "00", label: "Govt. Dues" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-white/10 rounded-lg p-2.5 sm:p-4 bg-white/[0.02]"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
                  {stat.num}
                </div>
                <div className="text-[11px] sm:text-xs text-zinc-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shared Text & Spec Table */}
      <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-5">
          {chapter.summary}
        </p>
        <dl className="divide-y divide-white/10 border-t border-white/10">
          {chapter.metrics.map((m) => (
            <div
              key={m.label}
              className="py-2.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
            >
              <dt className="text-zinc-500 shrink-0">{m.label}</dt>
              <dd className="text-white font-medium text-right">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [hoveredCandidate, setHoveredCandidate] = useState<string | null>(null);

  // 3D magnetic tilt for the centerpiece oath stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 180,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 26,
  });

  // Scroll-linked subtle depth parallax on the main photo
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoScale = useTransform(scrollYProgress, [0.05, 0.35], [1.08, 1]);

  const currentChapter = DOSSIER_CHAPTERS[activeChapter];

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-[#0a0a0a] pt-20 pb-10 px-4 md:px-12 overflow-hidden"
      id="initiatives"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* 2030 Editorial Kinetic Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-white/10 pb-8 md:pb-10 mb-10 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8"
        >
          <div>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.35em] text-zinc-400 mb-3 md:mb-4">
              Anantapur Municipal Corporation • Division 30
            </p>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-[-0.04em] text-white leading-[0.95]">
              Mandate &amp;{" "}
              <span className="text-zinc-500 font-light italic">Impact</span>
            </h2>
          </div>

          <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-md leading-relaxed">
            From a sworn-in mandate following the November 2026 repoll to
            grassroots leadership and global NRI foundations.
          </p>
        </motion.div>

        {/* STAGE 1: Spatial Oath Viewport + Live Mandate Telemetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12 md:mb-16">
          {/* Left 7 Cols: 3D Tilt Clean Photograph Stage (Zero overlays on faces) */}
          <div
            className="lg:col-span-7 flex flex-col"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex-1 aspect-[4/3] lg:aspect-auto min-h-[240px] sm:min-h-[340px] lg:min-h-[430px] rounded-xl overflow-hidden border border-white/15 bg-zinc-950 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            >
              <motion.img
                style={{ scale: photoScale }}
                src="/images/ward30-oath-stage.jpg"
                alt="Vennam Sivarami Reddy taking oath as Ward 30 Corporator"
                className="w-full h-full object-cover object-[48%_18%]"
              />
              {/* Precision corner frame ticks */}
              <div className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t border-l border-white/40" />
              <div className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-white/40" />
              <div className="pointer-events-none absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/40" />
              <div className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/40" />
            </motion.div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 text-xs tracking-wider uppercase text-zinc-400">
              <span>Swearing-in Ceremony • Ward 30 Corporator</span>
              <span className="text-zinc-500">Anantapuramu • Nov 2026</span>
            </div>
          </div>

          {/* Right 5 Cols: Election Telemetry Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10"
          >
            <div>
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-emerald-400 mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>2026 Repoll Result</span>
              </div>

              <div className="flex items-baseline gap-4 mb-3">
                <div className="text-6xl sm:text-7xl font-bold tracking-[-0.04em] text-white tabular-nums">
                  <AnimatedVoteCount target={1023} />
                </div>
                <span className="text-sm uppercase tracking-[0.2em] text-zinc-400">
                  Votes
                </span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                Secured <span className="text-white font-medium">51.2%</span>{" "}
                vote share with a{" "}
                <span className="text-white font-medium">+96 vote margin</span>{" "}
                after the State Election Commission ordered a repoll at Booth
                No. 3 in Ward 30.
              </p>

              {/* Interactive Vote Distribution Bars */}
              <div className="space-y-5 border-t border-white/10 pt-6">
                {ELECTION_CANDIDATES.map((cand) => {
                  const isDimmed =
                    hoveredCandidate && hoveredCandidate !== cand.name;
                  return (
                    <div
                      key={cand.name}
                      onMouseEnter={() => setHoveredCandidate(cand.name)}
                      onMouseLeave={() => setHoveredCandidate(null)}
                      className={`transition-opacity duration-200 cursor-default ${isDimmed ? "opacity-40" : "opacity-100"
                        }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 text-sm mb-2">
                        <div>
                          <span
                            className={`font-semibold ${cand.isWinner ? "text-white" : "text-zinc-300"
                              }`}
                          >
                            {cand.name}
                          </span>
                          <span className="ml-2 text-xs text-zinc-500 uppercase tracking-wider">
                            {cand.party}
                          </span>
                        </div>
                        <span className="font-mono text-sm text-white tabular-nums">
                          {cand.votes.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cand.barPercent}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.1,
                            ease: [0.16, 1, 0.3, 1],
                            delay: 0.2,
                          }}
                          className={`h-full rounded-full ${cand.isWinner
                            ? "bg-gradient-to-r from-blue-400 to-emerald-400"
                            : "bg-zinc-600"
                            }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 mt-8">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  Share
                </p>
                <p className="text-xl font-bold text-white mt-1 tabular-nums">
                  51.2%
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  Margin
                </p>
                <p className="text-xl font-bold text-emerald-400 mt-1 tabular-nums">
                  +96
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">
                  Category
                </p>
                <p className="text-xl font-bold text-white mt-1">Open</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* STAGE 2: Interactive 2030 Kinetic Dossier Switcher */}
        <div className="border-t border-white/10 pt-10 md:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 6 Cols: Mobile inline accordion + Desktop equal-height selector */}
            <div className="lg:col-span-6 flex flex-col lg:grid lg:grid-rows-4 divide-y divide-white/10 border-y border-white/10">
              {DOSSIER_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <div key={chapter.index} className="lg:h-full">
                    <button
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      onMouseEnter={() => {
                        if (window.matchMedia("(min-width: 1024px)").matches) {
                          setActiveChapter(idx);
                        }
                      }}
                      className="w-full lg:h-full text-left py-4 lg:py-6 group cursor-pointer focus:outline-none relative flex items-center"
                    >
                      <div className="w-full flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-4 md:gap-5">
                          <span
                            className={`font-mono text-xs tracking-widest transition-colors ${
                              isActive ? "text-emerald-400" : "text-zinc-600"
                            }`}
                          >
                            {chapter.index}
                          </span>
                          <div>
                            <h3
                              className={`text-lg sm:text-xl md:text-2xl font-bold tracking-tight transition-colors ${
                                isActive
                                  ? "text-white"
                                  : "text-zinc-500 group-hover:text-zinc-300"
                              }`}
                            >
                              {chapter.title}
                            </h3>
                            <p
                              className={`text-xs sm:text-sm mt-1 transition-colors ${
                                isActive ? "text-zinc-400" : "text-zinc-600"
                              }`}
                            >
                              {chapter.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-lg transition-transform duration-300 ${
                            isActive
                              ? "text-white rotate-90 lg:rotate-0 lg:translate-x-0"
                              : "text-zinc-700 lg:-translate-x-2"
                          }`}
                        >
                          →
                        </span>
                      </div>

                      {isActive && (
                        <motion.div
                          layoutId="dossier-active-line"
                          className="hidden lg:block absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-blue-400 via-emerald-400 to-transparent"
                          transition={{
                            type: "spring",
                            stiffness: 320,
                            damping: 30,
                          }}
                        />
                      )}
                    </button>

                    {/* Mobile-only inline preview right beneath the tapped row */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="lg:hidden overflow-hidden pb-5"
                        >
                          <DossierCard chapter={chapter} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right 6 Cols (Desktop): Uniform-Height Morphing Spatial Canvas */}
            <div className="hidden lg:flex lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.index}
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <DossierCard chapter={currentChapter} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* STAGE 3: Hanging Thread Press & Paper Clippings Marquee */}
        <PressClippings />
      </div>
    </section>
  );
}
