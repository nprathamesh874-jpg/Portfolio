"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title={<>Where I&apos;ve been <span className="text-gradient">building</span></>}
          description="Education and self-directed work — a growing set of shipped products."
        />

        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-blue/60 via-brand-purple/40 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-8">
            {experience.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`relative pl-12 md:grid md:grid-cols-2 md:gap-8 md:pl-0 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}
              >
                <div className={`glass rounded-2xl p-5 ${i % 2 ? "md:text-left" : "md:text-right"}`}>
                  <div className="mb-1 font-mono text-[11px] uppercase tracking-widest text-white/50">{e.period}</div>
                  <h3 className="text-lg font-semibold text-white">{e.title}</h3>
                  <div className="text-sm text-white/60">{e.org}</div>
                  <ul className={`mt-3 space-y-1 text-sm text-white/70 ${i % 2 ? "md:text-left" : "md:text-right"}`}>
                    {e.points.map((p) => <li key={p}>· {p}</li>)}
                  </ul>
                </div>
                <div className="absolute left-1.5 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6,#a855f7,#22d3ee)] text-white shadow-[0_0_20px_rgba(139,92,246,0.6)] md:left-1/2 md:-translate-x-1/2">
                  <Briefcase className="h-3 w-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}