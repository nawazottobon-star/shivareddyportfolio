"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const COMMUNITY_HIGHLIGHTS = [
  {
    quote:
      "A decisive 1,023-vote victory (51.2% vote share) in Ward 30, reflecting grassroots trust across Kakkalapalle, Hamali Colony, and adjoining localities.",
    name: "2026 Municipal Mandate",
    role: "Ward 30, Anantapur Municipal Corporation",
  },
  {
    quote:
      "Combining an MCA degree from PVKK College and 12+ years of Bengaluru & U.S. enterprise IT leadership (Dell, Wipro, GM Financial) with accessible Ward 30 representation.",
    name: "NRI-to-Civic Commitment",
    role: "Returning Home to Serve",
  },
  {
    quote:
      "Dedicated grassroots coordination with YSRCP workers and local residents through party campaigns and public outreach.",
    name: "Party & Field Leadership",
    role: "Former YSRCP State Joint Secretary",
  },
  {
    quote:
      "Verified clean public record with zero pending criminal cases and zero convictions in the October 2026 election affidavit.",
    name: "Transparent Standing",
    role: "Sworn Affidavit, Oct 2026",
  },
];

export default function Testimonials() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", role: "", quote: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/submit-testimonial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setSubmitStatus("success");
      setFormState({ name: "", role: "", quote: "" });
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitStatus("idle");
      }, 2000);
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-20 overflow-hidden"
      id="voices"
    >
      <div className="container mx-auto px-6 mb-10 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
        >
          Community{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Voices
          </span>
        </motion.h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed">
          Public mandate highlights and space for Ward 30 residents, peers, and
          supporters to share feedback.
        </p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ delay: 0.2 }}
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 rounded-full bg-white/5 border border-white/15 hover:bg-white/10 text-white transition-all text-sm font-medium"
        >
          Share Community Feedback
        </motion.button>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-24 md:w-32 h-full z-20 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 md:w-32 h-full z-20 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />

        <div className="flex w-max">
          <motion.div
            className="flex gap-8 px-4"
            animate={{ x: "-50%" }}
            transition={{
              duration: 32,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...COMMUNITY_HIGHLIGHTS, ...COMMUNITY_HIGHLIGHTS].map(
              (item, index) => (
                <div
                  key={index}
                  className="w-[285px] sm:w-[330px] md:w-[440px] p-6 sm:p-8 rounded-2xl bg-[#111] border border-white/10 shrink-0 flex flex-col justify-between"
                >
                  <p className="text-gray-200 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-white font-semibold text-base">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">{item.role}</p>
                  </div>
                </div>
              )
            )}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">
                Submit Community Feedback
              </h3>
              <p className="text-gray-400 mb-6 relative z-10 text-sm sm:text-base">
                Share your message, endorsement, or ward suggestion.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-base md:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Locality / Role
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Ward 30 Resident / Kakkalapalle"
                    value={formState.role}
                    onChange={(e) =>
                      setFormState({ ...formState, role: e.target.value })
                    }
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-base md:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Message / Endorsement
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.quote}
                    onChange={(e) =>
                      setFormState({ ...formState, quote: e.target.value })
                    }
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-base md:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {isSubmitting
                      ? "Sending..."
                      : submitStatus === "success"
                        ? "Submitted!"
                        : submitStatus === "error"
                          ? "Retry"
                          : "Submit"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
