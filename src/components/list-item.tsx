import Link from "next/link";

export function ListItem({ href, title }: { href: string; title: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-2xl border border-foreground/15 p-5 hover:border-foreground/40"
    >
      {title}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
