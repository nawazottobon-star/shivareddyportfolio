"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    category: "IT, NRI & Academic Roots",
    items: [
      "MCA (PVKK College, 2005)",
      "Oracle SOA & Enterprise Integration",
      "Wipro Tech Lead & Dell Sr. Analyst",
      "USA NRI Career (CA, MA & TX)",
      "GM Financial & SRI Infotech",
    ],
  },
  {
    category: "Ward 30 Governance",
    items: [
      "Anantapur Municipal Corporation",
      "Kakkalapalle & Hamali Colony",
      "Drinking Water & Drainage",
      "Roads & Streetlights",
      "Direct Citizen Access",
    ],
  },
  {
    category: "Grassroots Leadership",
    items: [
      "YSRCP Ward 30 Corporator",
      "Former State Joint Secretary",
      "JCS District Coordinator",
      "Public Outreach & Press",
      "Community Advocacy",
    ],
  },
];

export default function Skills() {
  return (
    <section
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-20 px-4 md:px-12 overflow-hidden"
      id="pillars"
    >
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Core{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Pillars
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Bridging global experience, civic responsibility, and grassroots
            leadership in Anantapuramu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PILLARS.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded-3xl bg-[#111] border border-white/10"
            >
              <h3 className="text-lg font-bold text-blue-300 mb-6 uppercase tracking-wider">
                {group.category}
              </h3>
              <ul className="divide-y divide-white/10">
                {group.items.map((item, sIdx) => (
                  <li
                    key={sIdx}
                    className="py-3 text-sm text-gray-300 first:pt-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
