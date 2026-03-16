"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Calendar, ChevronDown } from "lucide-react";
import { experience } from "../data/portfolio";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="relative py-32 mesh-bg" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Experience</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">
            Work History
          </h2>
        </motion.div>

        <div className="relative">
          <div className="space-y-6 pl-6 md:pl-20">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute -left-9 md:-left-[68px] top-6 w-4 h-4 rounded-full border-2 ${
                    job.current
                      ? "border-accent bg-accent/30 shadow-lg shadow-accent/30"
                      : "border-accent-2 bg-accent-2/20"
                  }`}
                />


                <div
                  className="glass rounded-2xl border border-white/5 overflow-hidden cursor-pointer"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {job.current && (
                            <span className="px-2 py-0.5 rounded text-xs bg-accent/15 text-accent border border-accent/20 font-mono">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-bold text-lg text-white">{job.role}</h3>
                        <p className="text-accent text-sm font-medium mt-0.5">{job.company}</p>
                      </div>
                      <motion.div
                        animate={{ rotate: expanded === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-slate-500 mt-1 shrink-0"
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-3 text-slate-400 text-xs">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {job.duration}
                      </span>
                    </div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ height: expanded === i ? "auto" : 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-white/5 pt-4">
                      <ul className="space-y-3">
                        {job.bullets.map((b, bi) => (
                          <motion.li
                            key={bi}
                            initial={{ opacity: 0, x: -10 }}
                            animate={expanded === i ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: bi * 0.06 }}
                            className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed"
                          >
                            <span className="text-accent mt-1 shrink-0 text-xs">▹</span>
                            {b}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
