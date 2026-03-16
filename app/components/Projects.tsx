"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "../data/portfolio";

function TelemetryVisual({ color }: { color: string }) {
  const points = [42,65,38,72,50,85,58,70,82,55,90,63,75,48,88,60,42,78,55,92];
  const max = 92, min = 38;
  const norm = points.map(p => ((p - min) / (max - min)) * 55 + 5);
  const pathD = norm.map((y, i) => `${i === 0 ? "M" : "L"} ${i * (200 / (points.length - 1))},${65 - y}`).join(" ");
  const areaD = pathD + ` L 200,65 L 0,65 Z`;

  return (
    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/5" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5">
        <div className="flex gap-1.5">
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />)}
        </div>
        <span className="text-xs font-mono text-slate-500 ml-1">telemetry_pipeline.py — running</span>
        <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />
      </div>
      <div className="flex gap-3 p-3">
        <div className="flex flex-col gap-2 shrink-0 justify-center">
          {[["500K+","records"],["40%","faster"],["99.8%","uptime"]].map(([v,l]) => (
            <div key={l} className="glass rounded-lg px-2.5 py-1.5 text-center">
              <div className="text-xs font-bold font-mono" style={{ color }}>{v}</div>
              <div className="text-xs text-slate-600">{l}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="text-xs text-slate-600 font-mono mb-1">Flight path coordinates</div>
          <svg viewBox="0 0 200 65" className="w-full flex-1">
            <defs>
              <linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.25" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={areaD} fill="url(#tg1)" />
            <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            {[4,9,14,19].map(i => (
              <circle key={i} cx={i * (200/(points.length-1))} cy={65-norm[i]} r="2.5" fill={color} opacity="0.8"/>
            ))}
          </svg>
          <div className="flex justify-between text-xs text-slate-700 font-mono">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommerceVisual({ color }: { color: string }) {
  const bars = [65,80,55,90,70,85,60,95,75,88,50,92];
  const max = 95;

  return (
    <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/5" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5">
        <div className="flex gap-1.5">
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />)}
        </div>
        <span className="text-xs font-mono text-slate-500 ml-1">dbt_pipeline — ✓ 24 models passed</span>
      </div>
      <div className="p-3 flex gap-3">
        <div className="flex-1">
          <div className="text-xs text-slate-600 font-mono mb-2">Daily order volume</div>
          <div className="flex items-end gap-1 h-24">
            {bars.map((b, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                style={{ height: `${(b / max) * 100}%`, background: i === 7 ? color : color + "50", originY: 1 }}
                className="flex-1 rounded-t-sm"
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-700 font-mono mt-1">
            <span>Jan</span><span>Jun</span><span>Dec</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0 justify-center">
          {[["90%","errors↓"],["24/7","automated"],["0","downtime"]].map(([v,l]) => (
            <div key={l} className="glass rounded-lg px-2.5 py-1.5 text-center">
              <div className="text-xs font-bold font-mono" style={{ color }}>{v}</div>
              <div className="text-xs text-slate-600">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const visuals = [TelemetryVisual, EcommerceVisual];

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
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">Featured Work</h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">End-to-end data engineering and analytics projects built for scale.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Visual = visuals[i];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group relative glass rounded-3xl border overflow-hidden"
                style={{ borderColor: project.color + "25" }}
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 opacity-70"
                  style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${project.color}08 0%, transparent 60%)` }} />

                <div className="relative p-6">
                  {/* Visual mockup */}
                  <div className="mb-5 group-hover:scale-[1.01] transition-transform duration-300">
                    <Visual color={project.color} />
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border shrink-0"
                      style={{ borderColor: project.color + "30", backgroundColor: project.color + "10" }}>
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">{project.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mt-1">{project.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.highlights.map((h) => (
                      <span key={h} className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ backgroundColor: project.color + "15", color: project.color }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-400 font-mono border border-white/5">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
