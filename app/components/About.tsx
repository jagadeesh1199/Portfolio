"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Database, Cloud, BarChart3, GitBranch } from "lucide-react";
import { stats } from "../data/portfolio";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      className="text-4xl md:text-5xl font-display font-extrabold gradient-text"
    >
      {inView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <CountUp target={value} suffix={suffix} />
        </motion.span>
      ) : (
        "0"
      )}
    </motion.span>
  );
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onAnimationComplete={() => {
          let start = 0;
          const end = target;
          const duration = 1800;
          const step = (timestamp: number) => {
            if (!ref.current) return;
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            ref.current.textContent = Math.floor(eased * end) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }}
      >
        0{suffix}
      </motion.span>
    </motion.span>
  );
}

const interests = [
  { icon: Database, label: "Data Engineering", color: "#00d4ff" },
  { icon: Cloud, label: "Cloud Analytics", color: "#7c3aed" },
  { icon: BarChart3, label: "Machine Learning", color: "#06ffa5" },
  { icon: GitBranch, label: "Scalable ETL/ELT", color: "#f59e0b" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 mesh-bg" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">About Me</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 text-white">
            The Person Behind the Data
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              I am a <span className="text-accent font-medium">Data Analyst and Data Engineer</span> with
              expertise in cloud data platforms, analytics engineering, and business intelligence.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I hold a <span className="text-white font-medium">Master&apos;s degree in Business Analytics</span> from
              the University of Maryland, where I graduated as a Terrapin Scholar.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Currently at <span className="text-accent-3 font-medium">InsOps Inc. in Chicago</span>, I work on
              enterprise-scale insurance datasets and cloud migrations. Previously, I built data warehouse
              solutions and BI dashboards for healthcare clients at Cognizant.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4">
              {interests.map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl glass border border-white/5"
                >
                  <Icon size={16} style={{ color }} />
                  <span className="text-sm text-slate-300">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent-2/10 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8 border border-accent/10">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center p-4"
                  >
                    <div className="text-4xl font-display font-extrabold gradient-text">
                      {inView && <CountUp target={stat.value} suffix={stat.suffix} />}
                    </div>
                    <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certification badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-accent-2/30 glow">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-white font-medium text-sm">Microsoft Azure Data Engineer Associate</div>
              <div className="text-slate-400 text-xs font-mono">DP-203 Certified</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
