"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../data/portfolio";

function SkillPill({ label, color, delay }: { label: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="px-4 py-2 rounded-lg text-sm font-medium border transition-all cursor-default"
      style={{
        borderColor: color + "30",
        backgroundColor: color + "10",
        color: color,
      }}
    >
      {label}
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-32 bg-deep-blue/30" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Skills</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">
            Technical Expertise
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A comprehensive toolkit spanning the modern data stack — from raw ingestion to polished dashboards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.1, duration: 0.5 }}
              className="glass glass-hover rounded-2xl p-6 border"
              style={{ borderColor: group.color + "20" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ backgroundColor: group.color }}
                />
                <h3 className="font-display font-semibold text-white text-sm tracking-wide uppercase">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <SkillPill
                    key={item}
                    label={item}
                    color={group.color}
                    delay={gi * 0.05 + ii * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
