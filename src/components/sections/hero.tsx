"use client";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, ArrowDown, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { MagneticButton } from "@/components/magnetic-button";
import { Particles } from "@/components/particles";

function useTypewriter(words: string[], typingMs = 80, holdMs = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: number;
    if (!del && text === word) {
      t = window.setTimeout(() => setDel(true), holdMs);
    } else if (del && text === "") {
      setDel(false);
      setI((n) => (n + 1) % words.length);
      return;
    } else {
      t = window.setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? typingMs / 2 : typingMs
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words, typingMs, holdMs]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="absolute inset-0 aurora-bg" />
      <Particles density={70} />

      {/* floating orbs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-brand-purple/25 blur-3xl animate-float-slow" style={{ animationDelay: "2s" }} />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-brand-cyan/20 blur-3xl animate-float-slow" style={{ animationDelay: "1s" }} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
            Available for SDE / SDE Intern / GET · Graduating {profile.graduation}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Hi <span className="inline-block origin-[70%_70%] animate-[float-slow_4s_ease-in-out_infinite]">👋</span>
            <br />
            I&apos;m <span className="text-gradient animate-gradient-move">Prathamesh</span>
            <br />
            <span className="text-white/90">Nalawade</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 font-mono text-lg text-white/70 sm:text-xl"
          >
            <span className="text-white/90 caret">{typed || "\u00A0"}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-base text-white/60 sm:text-lg"
          >
            {profile.tagline} I ship polished web apps with React, Node.js and Postgres — with a soft spot for computer networks and clean UI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects <ArrowDown className="h-4 w-4 -rotate-45" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              <Mail className="h-4 w-4" /> Contact Me
            </MagneticButton>
            <MagneticButton href={profile.github} target="_blank" variant="ghost">
              <Download className="h-4 w-4" /> Resume
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="mt-8 flex items-center gap-4 text-white/60"
          >
            <a href={profile.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm hover:text-white">
              <Github className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" /> GitHub
            </a>
            <span className="text-white/20">·</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm hover:text-white">
              <Linkedin className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" /> LinkedIn
            </a>
            <span className="text-white/20">·</span>
            <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 text-sm hover:text-white">
              <Mail className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" /> {profile.email}
            </a>
          </motion.div>
        </div>

        <HeroCard />
      </div>

      <a href="#about" className="absolute inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-2 text-xs text-white/40 hover:text-white/70">
        <span>Scroll</span>
        <ArrowDown className="h-3 w-3 animate-bounce" />
      </a>
    </section>
  );
}

function HeroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="glass-strong glow-border relative rounded-3xl p-5 shadow-[var(--shadow-elegant)]">
        <div className="flex items-center gap-2 pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-2 font-mono text-[11px] text-white/40">~/prathamesh.dev</span>
        </div>
        <pre className="overflow-hidden rounded-2xl bg-black/40 p-4 font-mono text-[12.5px] leading-relaxed text-white/80">
{`const me = {
  name: "Prathamesh Nalawade",
  role: "Full Stack Developer",
  stack: ["React", "Node.js", "TypeScript",
          "Postgres", "Supabase"],
  networking: ["Cisco", "OSI", "VLAN", "NAT"],
  building: ["NaariCare",
             "Warranty Reminder",
             "DukaanSathi"],
  status: "graduating 2026 → let's build."
};`}
        </pre>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { k: "3+", v: "Shipped apps" },
            { k: "10+", v: "Technologies" },
            { k: "2026", v: "Graduating" },
          ].map((s) => (
            <div key={s.v} className="glass rounded-xl px-2 py-3">
              <div className="text-lg font-semibold text-white">{s.k}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}