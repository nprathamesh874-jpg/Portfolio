import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft, ExternalLink, Github, Monitor, Laptop, Tablet, Smartphone,
  Sparkles, Activity, BookOpen, ShieldCheck, BellRing, Receipt, LayoutDashboard,
  Zap, ScanBarcode, Boxes, BarChart3, Users, ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MagneticButton } from "@/components/magnetic-button";
import { Particles } from "@/components/particles";

const iconMap: Record<string, any> = {
  Sparkles, Activity, BookOpen, ShieldCheck, BellRing, Receipt, LayoutDashboard,
  Zap, ScanBarcode, Boxes, BarChart3, Users,
};

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.name} — Case Study · Prathamesh Nalawade` },
          { name: "description", content: loaderData.project.description },
          { property: "og:title", content: `${loaderData.project.name} — Case Study` },
          { property: "og:description", content: loaderData.project.description },
        ]
      : [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectShowcase,
});

function ProjectShowcase() {
  const { project } = Route.useLoaderData() as { project: Project };
  const other = projects.filter((p) => p.slug !== project.slug);

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0" style={{ background: project.gradient, opacity: 0.35 }} />
        <div className="absolute inset-0 [background:radial-gradient(80%_60%_at_50%_0%,rgba(255,255,255,0.15),transparent_60%)]" />
        <Particles density={50} />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mt-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
                style={{ background: project.gradient }}
              >
                {project.name[0]}
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                {project.status}
              </span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-white/70">{project.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton href={project.liveUrl} target="_blank">
                <ExternalLink className="h-4 w-4" /> Live Demo
              </MagneticButton>
              <MagneticButton href={project.githubUrl} target="_blank" variant="outline">
                <Github className="h-4 w-4" /> GitHub
              </MagneticButton>
              <MagneticButton href={`#preview`} variant="ghost">
                <Monitor className="h-4 w-4" /> Live Preview
              </MagneticButton>
            </div>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] text-white/80">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Preview */}
      <LivePreview project={project} />

      {/* Overview */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {[
            { title: "Problem", body: project.problem },
            { title: "Solution", body: project.solution },
            { title: "Users", body: project.users },
          ].map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass rounded-2xl p-6"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-white/50">{o.title}</div>
              <p className="mt-2 text-sm text-white/80">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">Key features</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => {
              const Icon = iconMap[f.icon] ?? Sparkles;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="glass group relative overflow-hidden rounded-2xl p-5 transition-transform hover:-translate-y-1"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-brand-cyan ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-base font-semibold text-white">{f.title}</div>
                  <p className="mt-1 text-sm text-white/60">{f.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">System architecture</h2>
          <div className="glass-strong overflow-hidden rounded-3xl p-6">
            <div className="flex flex-wrap items-center gap-3">
              {project.architecture.map((n, i) => (
                <div key={n} className="flex items-center gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="glow-border rounded-xl bg-white/[0.04] px-4 py-2 text-sm text-white"
                  >
                    {n}
                  </motion.div>
                  {i < project.architecture.length - 1 && (
                    <ArrowUpRight className="h-4 w-4 rotate-45 text-white/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="relative py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">Challenges & solutions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.challenges.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-base font-semibold text-white">{c.title}</div>
                <p className="mt-2 text-sm text-white/70">{c.solution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future */}
      <section className="relative py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">What&apos;s next</h2>
          <div className="glass rounded-3xl p-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.future.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="h-2 w-2 rounded-full bg-[linear-gradient(135deg,#3b82f6,#a855f7,#22d3ee)]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="relative py-10 pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">Related projects</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {other.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="glass group relative overflow-hidden rounded-2xl p-1.5"
              >
                <div className="aspect-[16/9] rounded-xl" style={{ background: p.gradient }} />
                <div className="p-4">
                  <div className="text-sm text-white/60">{p.tagline}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <div className="text-lg font-semibold text-white">{p.name}</div>
                    <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function LivePreview({ project }: { project: Project }) {
  const [device, setDevice] = useState<"desktop" | "laptop" | "tablet" | "mobile">("desktop");
  const sizes = {
    desktop: "aspect-[16/10] max-w-6xl",
    laptop: "aspect-[16/10] max-w-5xl",
    tablet: "aspect-[3/4] max-w-md",
    mobile: "aspect-[9/19] max-w-[300px]",
  };
  const btn = (key: typeof device, Icon: any, label: string) => (
    <button
      key={key}
      onClick={() => setDevice(key)}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition ${
        device === key
          ? "bg-white/10 text-white ring-1 ring-white/15"
          : "text-white/60 hover:text-white"
      }`}
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );

  return (
    <section id="preview" className="relative py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/50">Live preview</div>
            <div className="text-xl font-semibold text-white">Try {project.name} right here</div>
          </div>
          <div className="glass inline-flex items-center gap-1 rounded-full p-1">
            {btn("desktop", Monitor, "Desktop")}
            {btn("laptop", Laptop, "Laptop")}
            {btn("tablet", Tablet, "Tablet")}
            {btn("mobile", Smartphone, "Mobile")}
          </div>
        </div>
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
          className={`glass-strong glow-border mx-auto overflow-hidden rounded-3xl p-2 ${sizes[device]}`}
        >
          <div className="flex items-center gap-1.5 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 flex-1 truncate rounded-md bg-black/40 px-2 py-1 text-center font-mono text-[11px] text-white/60">
              {project.liveUrl}
            </span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-white/70 hover:text-white"
            >
              <ExternalLink className="h-3 w-3" /> Open
            </a>
          </div>
          <div className="relative h-[calc(100%-2.5rem)] w-full overflow-hidden rounded-2xl bg-black">
            <iframe
              src={project.liveUrl}
              title={`${project.name} live preview`}
              loading="lazy"
              className="h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </motion.div>
        <p className="mt-3 text-center text-xs text-white/40">
          If the preview doesn&apos;t load due to hosting policy, click <span className="text-white/70">Open</span> to view {project.name} in a new tab.
        </p>
      </div>
    </section>
  );
}