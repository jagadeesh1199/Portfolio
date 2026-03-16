"use client";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

function DataNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
      });
    }

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,212,255,0.4)";
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.3;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-40"
    />
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-bg grid-pattern">
      <DataNetworkCanvas />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-2/5 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-mono tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-3 animate-pulse" />
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight"
          >
            <span className="text-white block">Jagadeesh</span>
            <span className="gradient-text block">Harinarayanan</span>
          </motion.h1>

          <motion.div variants={item} className="flex items-center gap-3 text-slate-400 font-mono text-sm md:text-base">
            <span className="text-accent">{">"}</span>
            <span>Data Analyst</span>
            <span className="text-accent/40">|</span>
            <span>Data Engineer</span>
          </motion.div>

          <motion.p
            variants={item}
            className="max-w-2xl text-slate-400 text-base md:text-lg leading-relaxed"
          >
            Building scalable data pipelines and analytics systems that transform
            complex datasets into{" "}
            <span className="text-accent-3 font-medium">actionable insights</span>.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 justify-center pt-2">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-accent text-midnight font-semibold hover:bg-accent/90 transition-all duration-200 hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-accent/30 text-accent font-semibold hover:bg-accent/10 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Me
            </a>
            <a
              href="#"
              className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 font-semibold hover:border-slate-500 transition-all duration-200 hover:-translate-y-0.5"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-6 pt-4">
            <a
              href="https://linkedin.com/in/jagadeesh-h-6b3b07244"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-accent transition-colors p-2"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:jagadeeshharinarayanan@gmail.com"
              className="text-slate-500 hover:text-accent transition-colors p-2"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-slate-600"
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
