"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap } from "lucide-react";
import { projects } from "../data/portfolio";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-32 bg-deep-blue/30" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Projects</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">
            Featured Work
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            End-to-end data engineering and analytics projects built for scale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative glass rounded-3xl border overflow-hidden"
              style={{ borderColor: project.color + "20" }}
            >
              {/* Top gradient bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-60"
                style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{
                  background: `radial-gradient(ellipse at top left, ${project.color}08 0%, transparent 60%)`,
                }}
              />

              <div className="relative p-8">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border"
                    style={{
                      borderColor: project.color + "30",
                      backgroundColor: project.color + "10",
                    }}
                  >
                    {project.icon}
                  </div>
                  <Zap
                    size={16}
                    style={{ color: project.color }}
                    className="opacity-40 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{ backgroundColor: project.color + "15", color: project.color }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="border-t border-white/5 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-slate-400 font-mono border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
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
