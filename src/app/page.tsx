import Link from "next/link";
import { DemoReady } from "@/components/demo-ready";

export default function Home() {
  return (
    <section className="mx-auto flex min-h-svh max-w-lg flex-col justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold tracking-tight">UI experiments</h1>
      <Link
        href="/demos/easing"
        className="flex items-center justify-between rounded-2xl border border-foreground/15 p-5 hover:border-foreground/40"
      >
        Linear vs. ease-out
        <span aria-hidden="true">→</span>
      </Link>
      <DemoReady />
    </section>
  );
}
