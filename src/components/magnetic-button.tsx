"use client";
import { motion } from "framer-motion";
import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
};

export function MagneticButton({ children, className, href, target, onClick, variant = "primary" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const onMove = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.25 });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  const base = "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 select-none";
  const variants: Record<string, string> = {
    primary: "text-white shadow-[0_10px_40px_-10px_rgba(59,130,246,0.6)] bg-[linear-gradient(120deg,#3b82f6,#a855f7,#22d3ee)] animate-gradient-move hover:opacity-95",
    outline: "text-white glass border border-white/15 hover:border-white/30",
    ghost: "text-white/80 hover:text-white",
  };

  const inner = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.4 }}
      className="pointer-events-none flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  const cls = cn(base, variants[variant], className);

  if (href) {
    return (
      <a
        ref={ref as never}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cls}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      suppressHydrationWarning
      ref={ref as never}
      type="button"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={cls}
    >
      {inner}
    </button>
  );
}