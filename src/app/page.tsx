import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function RootPage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6">
      <div className="glow-gold pointer-events-none absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/3" />

      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[var(--radius-lg)] bg-gold-gradient shadow-[var(--shadow-gold-lg)]">
          <Sparkles className="h-8 w-8 text-[#151007]" strokeWidth={2.25} />
        </div>

        <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight text-gold-gradient">
          GLAMGO
        </h1>
        <p className="mt-3 text-sm uppercase tracking-[0.3em] text-[var(--color-gray)]">
          Foundation — Step 1 of 12
        </p>

        <Card glass className="mt-10 w-full p-6 text-left">
          <Badge tone="gold">Design system online</Badge>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-gray)]">
            Next.js 15 · Tailwind v4 · Firebase · Framer Motion are wired up.
            Luxury Black &amp; Gold tokens, typography, glassmorphism utilities,
            and the folder architecture for every screen are in place.
          </p>
          <div className="divider-glint my-5" />
          <div className="flex flex-wrap gap-2">
            <Badge>Auth</Badge>
            <Badge>Firestore</Badge>
            <Badge>Storage</Badge>
            <Badge>i18n (EN/HE, RTL)</Badge>
            <Badge>Realtime listeners</Badge>
          </div>
        </Card>

        <Link href="/home" className="mt-8 w-full">
          <Button fullWidth size="lg">
            Preview home draft
          </Button>
        </Link>
      </div>
    </main>
  );
}
