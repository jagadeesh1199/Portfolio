"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-32 bg-deep-blue/40" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Big glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-accent/5 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Contact</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3 text-white">
            Let&apos;s Build Something
            <span className="gradient-text block">Together</span>
          </h2>
          <p className="text-slate-400 mt-6 text-lg max-w-xl mx-auto leading-relaxed">
            I&apos;m open to new opportunities in data engineering and analytics. Whether you have a
            project in mind or just want to connect, I&apos;d love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="mailto:jagadeeshharinarayanan@gmail.com"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-accent text-midnight font-semibold text-lg hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/20"
          >
            <Mail size={20} />
            Send an Email
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/jagadeesh-h-6b3b07244"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl border border-accent/30 text-accent font-semibold text-lg hover:bg-accent/10 transition-all duration-200"
          >
            <Linkedin size={20} />
            LinkedIn
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-500 text-sm"
        >
          <a href="mailto:jagadeeshharinarayanan@gmail.com" className="hover:text-accent transition-colors font-mono">
            jagadeeshharinarayanan@gmail.com
          </a>
          <span className="hidden sm:block text-slate-700">•</span>
          <a
            href="https://linkedin.com/in/jagadeesh-h-6b3b07244"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors font-mono"
          >
            linkedin.com/in/jagadeesh-h-6b3b07244
          </a>
        </motion.div>
      </div>
    </section>
  );
}
