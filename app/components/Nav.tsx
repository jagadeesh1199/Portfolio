"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light-mode", !dark);
  }, [dark]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass py-3" : "py-6"}`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <motion.a href="#" className="font-display font-bold text-xl" whileHover={{ scale: 1.05 }}>
          <span className="gradient-text">JH</span>
          <span className="text-slate-400 text-sm ml-2 font-mono">_portfolio</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a key={link.href} href={link.href}
              className="text-slate-400 hover:text-accent transition-colors duration-200 text-sm font-medium tracking-wide">
              {link.label}
            </a>
          ))}

          {/* Dark/Light toggle */}
          <motion.button
            onClick={() => setDark(!dark)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/30 transition-all"
            title="Toggle theme"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={dark ? "moon" : "sun"}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Moon size={15} /> : <Sun size={15} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          <a href="mailto:jagadeeshharinarayanan@gmail.com"
            className="px-4 py-2 rounded-lg border border-accent/40 text-accent text-sm font-medium hover:bg-accent/10 transition-all duration-200">
            Hire Me
          </a>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <motion.button
            onClick={() => setDark(!dark)}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-slate-400"
          >
            {dark ? <Moon size={15} /> : <Sun size={15} />}
          </motion.button>
          <button onClick={() => setOpen(!open)} className="text-slate-400 hover:text-accent transition-colors">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-accent/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)}
                  className="text-slate-300 hover:text-accent py-2 transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
