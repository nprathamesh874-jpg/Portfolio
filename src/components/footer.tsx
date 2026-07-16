"use client";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row">
        <div className="text-sm text-white/50">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Framer Motion.
        </div>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 text-white/60 hover:bg-white/5 hover:text-white">
            <Github className="h-4 w-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 text-white/60 hover:bg-white/5 hover:text-white">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full p-2 text-white/60 hover:bg-white/5 hover:text-white">
            <Mail className="h-4 w-4" />
          </a>
          <a href="#home" className="ml-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 hover:text-white">
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}