import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-[var(--radius-md)] bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-border-light)] to-[var(--color-secondary)] bg-[length:200%_100%]",
        className
      )}
      style={{ animation: "shimmer 1.8s ease-in-out infinite" }}
    />
  );
}
