"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

interface TimelineEntry {
  year: string;
  title: string;
  org: string;
  description: string;
}

const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: "Nov 2026 – Present",
    title: "Ward 30 Corporator",
    org: "Anantapur Municipal Corporation • YSRCP",
    description:
      "Won the Ward 30 seat with 1,023 votes (51.2% vote share, +96 margin) following an SEC-ordered repoll in Booth No. 3, and took oath as Corporator serving Kakkalapalle and Hamali Colony.",
  },
  {
    year: "Public & Party Leadership",
    title: "YSRCP State Joint Secretary & JCS Coordinator",
    org: "Yuvajana Sramika Rythu Congress Party, Anantapur",
    description:
      "Transitioned from his NRI IT career back to Anantapuramu for business and grassroots leadership—serving as YSRCP State Joint Secretary and JCS District Coordinator across regional campaigns and public advocacy.",
  },
  {
    year: "Joined Jan 2018 (USA • NRI)",
    title: "Sr. Oracle SOA Application Developer",
    org: "GM Financial • Dallas-Fort Worth Metroplex, Texas",
    description:
      "Led enterprise Oracle SOA application integrations in the Dallas-Fort Worth Metroplex prior to transitioning home to Anantapuramu for business and active politics.",
  },
  {
    year: "Jun 2015 – Nov 2017 (USA • NRI)",
    title: "Sr. SOA Developer",
    org: "SRI Infotech • Norwood, Massachusetts",
    description:
      "Delivered enterprise Service-Oriented Architecture (SOA) development and integration solutions across a 2.5-year tenure in Massachusetts.",
  },
  {
    year: "May 2014 – May 2015 (USA • NRI)",
    title: "Programmer Analyst",
    org: "Orian Engineers Incorporated • California",
    description:
      "Began his United States IT career in California as a Programmer Analyst before advancing into senior SOA roles.",
  },
  {
    year: "Dec 2011 – Apr 2014",
    title: "Tech Lead",
    org: "Wipro Limited • Bengaluru, Karnataka",
    description:
      "Served as Tech Lead in Bengaluru for nearly two and a half years, guiding delivery teams and enterprise software development.",
  },
  {
    year: "Sep 2008 – Dec 2011",
    title: "Software Development Sr. Analyst",
    org: "Dell International Services India Pvt. Ltd. • Bengaluru",
    description:
      "Worked over three years in Bengaluru as a Software Development Senior Analyst building enterprise applications.",
  },
  {
    year: "May 2006 – Sep 2008",
    title: "Sr. Developer",
    org: "PSI Data Systems",
    description:
      "Launched his full-time software career shortly after completing his postgraduate studies, rising to Senior Developer over 2 years and 5 months.",
  },
  {
    year: "2005",
    title: "Master of Computer Applications (MCA)",
    org: "PVKK College, Ananthapuramu",
    description:
      "Completed postgraduate studies in Computer Applications in Anantapur, laying the foundation for his 12+ year enterprise IT career.",
  },
  {
    year: "1996",
    title: "Secondary School Certificate (SSC)",
    org: "Vinaykumar High School, Ananthapuramu",
    description:
      "Completed early schooling in Ananthapuramu, rooted in the local community he now represents.",
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-20 px-4 md:px-12 overflow-hidden"
      id="journey"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[20%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Journey
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From Anantapur classrooms and an MCA in 2005 to Bengaluru and U.S.
            enterprise IT roles, grassroots mobilization, and Ward 30
            representation.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/20 via-emerald-500/50 to-blue-500/20 transform md:-translate-x-1/2" />

          <div className="space-y-6 md:space-y-10">
            {TIMELINE_DATA.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      className={`relative flex items-center ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div className="hidden md:block w-1/2" />

      <div className="absolute left-[20px] md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#0a0a0a] transform -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
        <div className="absolute inset-0 bg-emerald-400 blur-sm opacity-70" />
      </div>

      <div
        className={`w-full md:w-1/2 pl-12 md:pl-0 ${
          isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
        }`}
      >
        <div className="group relative p-4 sm:p-5 md:p-6 bg-[#111] border border-white/10 rounded-2xl hover:border-white/25 transition-colors duration-300">
          <div
            className={`flex flex-col ${
              isEven ? "md:items-end" : "md:items-start"
            } mb-2`}
          >
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-[0.2em] mb-2">
              {item.year}
            </span>
            <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
              {item.title}
            </h3>
          </div>

          <p className="text-sm text-emerald-300 mb-3 font-medium uppercase tracking-wider">
            {item.org}
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
