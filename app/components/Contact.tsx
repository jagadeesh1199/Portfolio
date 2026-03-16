"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Linkedin, Github, ArrowUpRight, Send, CheckCircle, Loader } from "lucide-react";

const socialLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "jagadeeshharinarayanan@gmail.com",
    href: "mailto:jagadeeshharinarayanan@gmail.com",
    color: "#00d4ff",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "jagadeesh-h-6b3b07244",
    href: "https://linkedin.com/in/jagadeesh-h-6b3b07244",
    color: "#0077b5",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/jagadeesh",
    href: "https://github.com",
    color: "#7c3aed",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-32 bg-deep-blue/40" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-accent/4 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase">Contact</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl mt-3 text-white">
            Let&apos;s Build Something
            <span className="gradient-text block">Together</span>
          </h2>
          <p className="text-slate-400 mt-5 text-lg max-w-xl mx-auto leading-relaxed">
            Open to data engineering and analytics roles. Drop me a message — I typically respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="md:col-span-3 glass rounded-3xl border border-white/5 p-8"
          >
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-accent-3/10 border border-accent-3/30 flex items-center justify-center">
                  <CheckCircle size={32} className="text-accent-3" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">Message Sent!</h3>
                <p className="text-slate-400">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-2 text-accent text-sm hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-display font-semibold text-white text-lg mb-1">Send a Message</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { key: "name", label: "Your Name", placeholder: "Jane Smith", type: "text" },
                    { key: "email", label: "Email Address", placeholder: "jane@company.com", type: "email" },
                  ].map(({ key, label, placeholder, type }) => (
                    <div key={key} className="flex flex-col gap-1.5">
                      <label className="text-xs text-slate-400 font-medium tracking-wide">{label}</label>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[key as keyof typeof form]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent/40 focus:bg-white/8 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-medium tracking-wide">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Data Engineer role at Acme Corp"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent/40 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-medium tracking-wide">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project you have in mind..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent/40 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={status === "sending"}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-accent text-midnight font-semibold text-sm hover:bg-accent/90 transition-all shadow-lg shadow-accent/20 disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <><Loader size={16} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Social links sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="md:col-span-2 flex flex-col gap-4"
          >
            <div className="glass rounded-3xl border border-white/5 p-6 mb-2">
              <h3 className="font-display font-semibold text-white text-sm uppercase tracking-widest mb-4">Find Me On</h3>
              <div className="flex flex-col gap-3">
                {socialLinks.map(({ icon: Icon, label, value, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/3 transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                      style={{ backgroundColor: color + "15", borderColor: color + "30" }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 font-medium">{label}</div>
                      <div className="text-sm text-slate-300 truncate">{value}</div>
                    </div>
                    <ArrowUpRight size={14} className="ml-auto text-slate-600 group-hover:text-slate-400 shrink-0 transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl border border-white/5 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-accent-3 animate-pulse" />
                <span className="text-xs text-slate-400 font-mono">Available for work</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Currently based in <span className="text-white font-medium">Chicago, IL</span>. Open to remote and hybrid roles in data engineering, analytics, and BI.
              </p>
              <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {["Data Engineering","Analytics","BI","Remote OK"].map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/15">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
