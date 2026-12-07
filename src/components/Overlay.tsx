"use client";

import { useTransform, motion, MotionValue } from "framer-motion";

export default function Overlay({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  // Synced to the 10s video:
  // 0.00 - 0.24: IT attire portrait
  // 0.24 - 0.56: Foreground wipe & transition
  // 0.56 - 0.92: White shirt + YSRCP shawl namaste reveal
  const opacity1 = useTransform(scrollYProgress, [0, 0.14, 0.24], [1, 1, 0]);
  const opacity2 = useTransform(
    scrollYProgress,
    [0.24, 0.3, 0.48, 0.56],
    [0, 1, 1, 0]
  );
  const opacity3 = useTransform(
    scrollYProgress,
    [0.56, 0.64, 0.82, 0.92],
    [0, 1, 1, 0]
  );

  const y1 = useTransform(scrollYProgress, [0, 0.24], [0, -32]);
  const y2 = useTransform(scrollYProgress, [0.24, 0.56], [32, -32]);
  const y3 = useTransform(scrollYProgress, [0.56, 0.92], [32, -32]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 text-white">
      {/* Beat 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-end md:items-center justify-start px-5 pb-24 md:pb-0 md:pl-16 lg:pl-24"
      >
        <div className="max-w-sm sm:max-w-md lg:max-w-lg">
          <p className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.25em] text-blue-400 mb-2 md:mb-3 font-medium">
            Ward 30 Corporator, Anantapur
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-3 md:mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            Vennam <br className="hidden md:block" />
            Sivarami Reddy
          </h1>
          <p className="text-xs sm:text-base md:text-lg font-light text-gray-300 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            MCA Graduate &amp; Former Sr. Oracle SOA Developer serving Ward 30,
            Anantapur Municipal Corporation.
          </p>
        </div>
      </motion.div>

      {/* Beat 2: Left-aligned on mobile, right-aligned on desktop */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-end md:items-center justify-start md:justify-end px-5 pb-24 md:pb-0 md:pr-16 lg:pr-24 text-left md:text-right"
      >
        <div className="max-w-sm sm:max-w-md lg:max-w-lg">
          <p className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.25em] text-emerald-400 mb-2 md:mb-3 font-medium">
            Bengaluru &amp; USA IT Career
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            From enterprise IT leadership <br />
            to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              people-first
            </span>{" "}
            governance.
          </h2>
        </div>
      </motion.div>

      {/* Beat 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-end md:items-center justify-start px-5 pb-24 md:pb-0 md:pl-16 lg:pl-24"
      >
        <div className="max-w-sm sm:max-w-md lg:max-w-lg">
          <p className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.25em] text-blue-400 mb-2 md:mb-3 font-medium">
            2026 Municipal Mandate
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            1,023 votes. 51.2% share. <br />
            Serving{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">
              Ward 30
            </span>{" "}
            with integrity.
          </h2>
        </div>
      </motion.div>
    </div>
  );
}
