import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "gold" | "green" | "red" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

const TONE_CLASSES: Record<Tone, string> = {
  gold: "bg-[var(--color-gold)]/12 text-[var(--color-gold-light)] border-[var(--color-gold)]/30",
  green: "bg-[var(--color-green)]/12 text-[var(--color-green)] border-[var(--color-green)]/30",
  red: "bg-[var(--color-red)]/12 text-[var(--color-red)] border-[var(--color-red)]/30",
  neutral: "bg-white/5 text-[var(--color-gray)] border-white/10",
};

export function Badge({ className, tone = "neutral", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium",
        TONE_CLASSES[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
