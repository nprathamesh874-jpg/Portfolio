"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { MagneticButton } from "@/components/magnetic-button";

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let&apos;s build something <span className="text-gradient">together</span></>}
          description="Open to full-time roles, internships and interesting freelance builds. I usually reply within a day."
        />

        <div className="glass-strong glow-border grid overflow-hidden rounded-3xl md:grid-cols-[1fr_1.2fr]">
          <div className="border-b border-white/10 p-8 md:border-b-0 md:border-r">
            <h3 className="text-xl font-semibold text-white">Reach out</h3>
            <p className="mt-1 text-sm text-white/60">The fastest ways to get in touch.</p>
            <div className="mt-6 space-y-3">
              <ContactLink href={`mailto:${profile.email}`} icon={<Mail className="h-4 w-4" />} label="Email" value={profile.email} />
              <ContactLink href={`tel:${profile.phone.replace(/\s/g, "")}`} icon={<Phone className="h-4 w-4" />} label="Phone" value={profile.phone} />
              <ContactLink href={profile.linkedin} icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" value="/prathamesh-nalawade" target />
              <ContactLink href={profile.github} icon={<Github className="h-4 w-4" />} label="GitHub" value="@nprathamesh519" target />
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="font-mono text-[11px] uppercase tracking-widest text-white/50">Availability</div>
              <div className="mt-1 text-sm text-white/80">Open to SDE / Full Stack / Intern / GET roles · Graduating {profile.graduation}</div>
            </div>
          </div>

          <form suppressHydrationWarning onSubmit={onSubmit} className="p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" required />
              <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <Field label="Message" name="message" placeholder="Tell me a bit about what you're building..." textarea required />
            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-white/50">{sent ? "Opening your mail client…" : "I respond within ~24 hours."}</span>
              <MagneticButton>
                <Send className="h-4 w-4" /> Send Message
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon, label, value, href, target }: { icon: React.ReactNode; label: string; value: string; href: string; target?: boolean }) {
  return (
    <motion.a
      whileHover={{ x: 4 }}
      href={href}
      target={target ? "_blank" : undefined}
      rel={target ? "noreferrer" : undefined}
      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-brand-cyan ring-1 ring-white/10">{icon}</span>
      <span className="min-w-0">
        <div className="text-[11px] uppercase tracking-widest text-white/40">{label}</div>
        <div className="truncate text-sm text-white/85 group-hover:text-white">{value}</div>
      </span>
    </motion.a>
  );
}

function Field({ label, name, placeholder, type = "text", textarea, required }: { label: string; name: string; placeholder?: string; type?: string; textarea?: boolean; required?: boolean }) {
  const base = "mt-1 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/25";
  return (
    <label className={"block text-xs uppercase tracking-widest text-white/50 " + (textarea ? "mt-4" : "")}>
      {label}
      {textarea ? (
        <textarea suppressHydrationWarning name={name} placeholder={placeholder} required={required} rows={5} className={base} />
      ) : (
        <input suppressHydrationWarning name={name} type={type} placeholder={placeholder} required={required} className={base} />
      )}
    </label>
  );
}