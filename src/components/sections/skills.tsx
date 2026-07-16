"use client";
import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import {
  Code2, Layout, Server, Database, Network, Wrench,
} from "lucide-react";

const icons: Record<string, typeof Code2> = {
  Programming: Code2,
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  Networking: Network,
  Tools: Wrench,
};

export function Skills() {
  const groups = Object.entries(skills);
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title={<>My <span className="text-gradient">toolkit</span></>}
          description="The technologies I use to design, build and ship modern applications."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(([group, list], i) => {
            const Icon = icons[group] ?? Code2;
            return (
              <motion.div
                key={group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass glow-border group relative overflow-hidden rounded-2xl p-6"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_10%_0%,rgba(59,130,246,0.18),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] text-brand-cyan ring-1 ring-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{group}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {list.map((s) => (
                      <motion.span
                        key={s}
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/80 hover:border-brand-purple/40 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}