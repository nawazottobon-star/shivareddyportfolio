"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";
import { useRef, useState, useEffect, SVGProps } from "react";
import Link from "next/link";

const Icons = {
  Home: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Award: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Users: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  BookOpen: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  Zap: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Compass: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  Mail: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Video: (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="14" height="14" x="2" y="5" rx="2" />
      <path d="m16 10 6-3v10l-6-3Z" />
    </svg>
  ),
};

const DOCK_ITEMS = [
  { id: "home", icon: Icons.Home, label: "Home", href: "#home" },
  {
    id: "initiatives",
    icon: Icons.Award,
    label: "Mandate & Impact",
    href: "#initiatives",
  },
  {
    id: "ground-work",
    icon: Icons.Video,
    label: "On The Ground",
    href: "#ground-work",
  },
  { id: "voices", icon: Icons.Users, label: "Community", href: "#voices" },
  { id: "insights", icon: Icons.BookOpen, label: "Insights", href: "#insights" },
  { id: "pillars", icon: Icons.Zap, label: "Pillars", href: "#pillars" },
  { id: "journey", icon: Icons.Compass, label: "Journey", href: "#journey" },
  { id: "connect", icon: Icons.Mail, label: "Connect", href: "#connect" },
];

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setIsDesktopPointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <motion.div
      onMouseMove={(e) => {
        if (isDesktopPointer) mouseX.set(e.pageX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-5 left-1/2 -translate-x-1/2 z-50 flex h-12 md:h-14 max-w-[95vw] md:max-w-none items-center md:items-end gap-1 sm:gap-2 md:gap-4 rounded-2xl border border-white/10 bg-black/65 md:bg-black/50 px-2.5 sm:px-3.5 md:px-4 md:pb-2.5 backdrop-blur-md"
    >
      {DOCK_ITEMS.map((item) => (
        <DockIcon
          key={item.id}
          mouseX={mouseX}
          item={item}
          isDesktopPointer={isDesktopPointer}
        />
      ))}
    </motion.div>
  );
}

function DockIcon({
  mouseX,
  item,
  isDesktopPointer,
}: {
  mouseX: MotionValue<number>;
  item: (typeof DOCK_ITEMS)[number];
  isDesktopPointer: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 72, 40]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <Link href={item.href}>
      <motion.div
        ref={ref}
        style={isDesktopPointer ? { width } : undefined}
        className="aspect-square w-8 sm:w-9 md:w-10 rounded-full bg-gray-800/70 border border-white/10 flex items-center justify-center hover:bg-gray-700/90 transition-colors group relative"
      >
        <item.icon className="w-1/2 h-1/2 text-gray-200 group-hover:text-white" />

        <span className="hidden md:block absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2.5 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
          {item.label}
        </span>
      </motion.div>
    </Link>
  );
}
