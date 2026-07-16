"use client";
import { motion } from "framer-motion";
import { Network, Router, Cable, Server, Globe, Shield } from "lucide-react";
import { networking } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

const icons = [Network, Router, Cable, Server, Globe, Shield];

export function Networking() {
  return (
    <section id="networking" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Networking"
          title={<>Packets, routes & <span className="text-gradient">protocols</span></>}
          description="Beyond web development, I love working with computer networks — hands-on in Cisco Packet Tracer and comfortable with the fundamentals."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {networking.map((n, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={n.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass group relative overflow-hidden rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-brand-cyan ring-1 ring-white/10">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-base font-semibold text-white">{n.title}</div>
                <p className="mt-1 text-sm text-white/60">{n.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* mini topology */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong mt-10 overflow-hidden rounded-3xl p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-white/50">Packet Tracer</div>
              <div className="text-lg font-semibold text-white">Sample topology · Inter-VLAN routing</div>
            </div>
            <div className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-white/60">
              Router · Switch · VLAN 10 · VLAN 20
            </div>
          </div>
          <TopologySVG />
        </motion.div>
      </div>
    </section>
  );
}

function TopologySVG() {
  return (
    <svg viewBox="0 0 800 220" className="h-auto w-full">
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {/* router */}
      <g>
        <rect x="360" y="20" width="80" height="40" rx="8" fill="rgba(255,255,255,0.06)" stroke="url(#g)" />
        <text x="400" y="45" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">Router</text>
      </g>
      {/* switch */}
      <g>
        <rect x="360" y="100" width="80" height="34" rx="8" fill="rgba(255,255,255,0.06)" stroke="url(#g)" />
        <text x="400" y="122" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">Switch</text>
      </g>
      {/* PCs */}
      {[
        { x: 100, y: 170, label: "PC · VLAN10" },
        { x: 260, y: 170, label: "PC · VLAN10" },
        { x: 500, y: 170, label: "PC · VLAN20" },
        { x: 660, y: 170, label: "PC · VLAN20" },
      ].map((p, i) => (
        <g key={i}>
          <rect x={p.x - 40} y={p.y} width="80" height="30" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
          <text x={p.x} y={p.y + 19} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">{p.label}</text>
        </g>
      ))}
      {/* lines */}
      {[
        [400, 60, 400, 100],
        [400, 134, 100, 170],
        [400, 134, 260, 170],
        [400, 134, 500, 170],
        [400, 134, 660, 170],
      ].map((l, i) => (
        <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="url(#g)" strokeWidth="1.5" strokeDasharray="4 6">
          <animate attributeName="stroke-dashoffset" from="0" to="20" dur="1.2s" repeatCount="indefinite" />
        </line>
      ))}
    </svg>
  );
}