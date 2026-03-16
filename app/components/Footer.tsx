"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          © {new Date().getFullYear()} Jagadeesh Harinarayanan. All rights reserved.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-xs"
        >
          Built with{" "}
          <span className="text-accent">Next.js</span>{" · "}
          <span className="text-accent-2">Framer Motion</span>{" · "}
          <span className="text-accent-3">Tailwind CSS</span>
        </motion.p>
      </div>
    </footer>
  );
}
