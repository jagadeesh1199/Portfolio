"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";
import { education } from "../data/portfolio";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative py-32 mesh-bg" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Education</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">
            Academic Background
          </h2>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass glass-hover rounded-2xl border border-white/5 p-8"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-2xl">
                  {edu.flag}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-white">{edu.school}</h3>
                      <p className="text-slate-400 mt-1">{edu.degree}</p>
                    </div>
                    <span className="text-slate-500 text-sm font-mono">{edu.graduated}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4">
                    {edu.gpa && (
                      <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-3/10 border border-accent-3/20 text-accent-3 text-sm font-medium">
                        <GraduationCap size={14} />
                        GPA: {edu.gpa}
                      </span>
                    )}
                    {edu.award && (
                      <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-2/10 border border-accent-2/20 text-accent-2 text-sm font-medium">
                        <Award size={14} />
                        {edu.award}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
