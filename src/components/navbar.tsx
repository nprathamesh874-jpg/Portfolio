"use client";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "networking", label: "Networking" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 100], ["rgba(5,8,22,0)", "rgba(5,8,22,0.7)"]);
  const border = useTransform(scrollY, [0, 100], ["rgba(255,255,255,0)", "rgba(255,255,255,0.08)"]);

  return (
    <motion.header
      style={{ backgroundColor: bg, borderColor: border }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-2 font-display text-base font-semibold">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,#3b82f6,#a855f7,#22d3ee)] shadow-[0_0_20px_rgba(139,92,246,0.8)]" />
          <span className="text-white/90 group-hover:text-white">Prathamesh<span className="text-gradient">.dev</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full px-3 py-1.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
             className="rounded-full p-2 text-white/70 transition hover:bg-white/5 hover:text-white">
            <Github className="h-4 w-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
             className="rounded-full p-2 text-white/70 transition hover:bg-white/5 hover:text-white">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email"
             className="rounded-full p-2 text-white/70 transition hover:bg-white/5 hover:text-white">
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}