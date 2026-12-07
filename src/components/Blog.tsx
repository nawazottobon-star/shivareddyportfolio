"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  readTime: string;
}

const ARTICLES: Article[] = [
  {
    id: "mca-it-to-public-service",
    title: "From Bengaluru & U.S. Enterprise IT to Municipal Service",
    excerpt:
      "How a 12+ year journey from PVKK College MCA (2005) through Dell, Wipro, and U.S. Oracle SOA roles led back to serving Anantapur.",
    body: "After completing his MCA at PVKK College, Ananthapuramu in 2005, Vennam Sivarami Reddy worked at PSI Data Systems, Dell International Services, and Wipro Limited (Tech Lead) in Bengaluru before moving to the United States in 2014—serving at Orian Engineers (California), SRI Infotech (Massachusetts), and GM Financial (Dallas-Fort Worth, joined Jan 2018) as a Sr. Oracle SOA Application Developer. Returning home to Anantapuramu for business and grassroots politics, he brings global exposure and structured execution to Ward 30 representation.",
    category: "Background",
    readTime: "3 min read",
  },
  {
    id: "ward-30-repoll-mandate",
    title: "The 2026 Ward 30 Repoll & Victory",
    excerpt:
      "A closer look at the closely watched Anantapur Municipal Corporation Ward 30 race and the 1,023-vote mandate.",
    body: "Ward 30 of the Anantapur Municipal Corporation drew state-wide focus during the November 2026 municipal elections after allegations of polling irregularities prompted the State Election Commission to order a repoll. Standing as the YSRCP candidate, Vennam Sivarami Reddy secured 1,023 votes (51.2% share), winning by 96 votes over BJP's C. Ashok Reddy (927 votes) and independent Kutagula Anil Kumar (29 votes), and subsequently took oath as Corporator.",
    category: "Election 2026",
    readTime: "4 min read",
  },
  {
    id: "kakkalapalle-vision",
    title: "Priorities for Kakkalapalle, Hamali Colony & Div. 30",
    excerpt:
      "Strengthening essential civic amenities, transparent communication, and grassroots responsiveness across Ward 30.",
    body: "Covering Kakkalapalle (R) (OG) (Part), Hamali Colony, and surrounding neighborhoods in Anantapuramu, Ward 30 requires sustained focus on everyday civic needs—roads, drainage, clean water supply, and rapid municipal coordination. Direct citizen accessibility remains the cornerstone of representing the division.",
    category: "Governance",
    readTime: "3 min read",
  },
];

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <section
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-20 px-4 md:px-12 overflow-hidden"
      id="insights"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 md:mb-10 text-center tracking-tight"
        >
          Insights &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Perspective
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {ARTICLES.map((article, index) => (
            <motion.button
              type="button"
              key={article.id}
              onClick={() => setActiveArticle(article)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative block h-full text-left cursor-pointer"
            >
              <div className="h-full bg-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-colors flex flex-col p-8">
                <div className="flex justify-between items-center mb-6 text-xs uppercase tracking-widest">
                  <span className="text-blue-400 font-semibold">
                    {article.category}
                  </span>
                  <span className="text-gray-500">{article.readTime}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6 flex-1">
                  {article.excerpt}
                </p>

                <div className="flex items-center text-emerald-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  Read Brief <span className="ml-2">→</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#141414] border border-white/10 p-6 sm:p-8 md:p-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs uppercase tracking-[0.2em] text-blue-300 font-semibold">
                  {activeArticle.category}
                </span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  Close ✕
                </button>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {activeArticle.title}
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {activeArticle.body}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
