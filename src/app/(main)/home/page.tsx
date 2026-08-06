import { Card } from "@/components/ui/Card";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Card glass className="p-8 text-center">
        <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-white)]">
          Home screen
        </p>
        <p className="mt-2 text-sm text-[var(--color-gray)]">
          Hero, search bar, categories, and nearby professionals arrive in the
          next step.
        </p>
      </Card>
    </main>
  );
}
