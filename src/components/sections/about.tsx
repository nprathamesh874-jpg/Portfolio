"use client";
import { motion } from "framer-motion";
import { GraduationCap, Rocket, Network, Cpu } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const items = [
  {
    icon: GraduationCap,
    title: "Computer Engineering Student",
    body: "Final-year B.E. Computer Engineering, graduating in 2026. Deep focus on full-stack web and computer networks.",
  },
  {
    icon: Rocket,
    title: "Full Stack Developer",
    body: "React, TypeScript, Node.js and Postgres. I love clean UI, thoughtful UX and shipping real, usable products.",
  },
  {
    icon: Network,
    title: "Networking Enthusiast",
    body: "Hands-on with Cisco Packet Tracer — routing, switching, VLANs, subnetting, DHCP, DNS, NAT and TCP/IP.",
  },
  {
    icon: Cpu,
    title: "Career Objective",
    body: "Looking for SDE, Full Stack, Frontend/Backend, GET or SDE Intern roles where I can ship, learn fast, and grow.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title={<>A short story about <span className="text-gradient">me</span></>}
          description="I build modern web applications end-to-end — from database schemas and APIs to polished, animated interfaces."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-blue/10 blur-2xl transition-opacity duration-500 group-hover:bg-brand-purple/20" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-brand-cyan ring-1 ring-white/10">
                  <it.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{it.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{it.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}