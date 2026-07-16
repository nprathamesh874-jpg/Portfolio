"use client";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Eye } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title={<>Projects I&apos;ve <span className="text-gradient">shipped</span></>}
          description="Real, deployed products — click any card for an immersive project experience with live preview, architecture and case study."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="glass glow-border group relative overflow-hidden rounded-3xl p-1.5"
      >
        <div
          onClick={() => navigate({ to: "/projects/$slug", params: { slug: project.slug } })}
          className="block rounded-[calc(1.5rem-6px)] cursor-pointer"
        >
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-2xl"
            style={{ background: project.gradient }}
          >
            <div className="absolute inset-0 opacity-30 mix-blend-overlay [background:radial-gradient(60%_60%_at_20%_10%,rgba(255,255,255,0.5),transparent_60%)]" />
            <div className="absolute inset-0 [background:linear-gradient(180deg,transparent_40%,rgba(5,8,22,0.85))]" />

            {/* browser chrome */}
            <div className="absolute left-4 right-4 top-4 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="h-2 w-2 rounded-full bg-white/40" />
              <span className="ml-3 truncate rounded-md bg-black/25 px-2 py-0.5 font-mono text-[10px] text-white/70">
                {project.liveUrl.replace(/^https?:\/\//, "")}
              </span>
            </div>

            <div className="absolute inset-x-5 bottom-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/70">{project.status}</div>
              <div className="mt-1 text-2xl font-semibold text-white drop-shadow">{project.name}</div>
            </div>

            <motion.div
              className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/15 p-2 backdrop-blur transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            >
              <ArrowUpRight className="h-4 w-4 text-white" />
            </motion.div>
          </div>

          <div className="p-5">
            <div className="text-sm text-white/60">{project.tagline}</div>
            <p className="mt-2 text-sm text-white/70">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/70">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80 ring-1 ring-white/10">
                <Eye className="h-3.5 w-3.5" /> View Details
              </span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-white/70 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Live
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-white/70 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" /> Code
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}