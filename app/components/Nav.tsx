"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links: { href: string; label: string; short?: string; match: (p: string) => boolean }[] = [
  { href: "/", label: "Learn", match: (p: string) => p === "/" || p.startsWith("/learn") || p.startsWith("/verbs") },
  { href: "/vocab", label: "Words", match: (p: string) => p.startsWith("/vocab") },
  { href: "/sentences", label: "Sentences", match: (p: string) => p.startsWith("/sentences") },
  { href: "/practice", label: "Flashcards", short: "Cards", match: (p: string) => p.startsWith("/practice") },
  { href: "/quiz", label: "Quiz", match: (p: string) => p.startsWith("/quiz") },
  { href: "/homework", label: "Homework", match: (p: string) => p.startsWith("/homework") },
];

export default function Nav() {
  const path = usePathname() ?? "/";
  return (
    <nav aria-label="Main" className="row mainnav" style={{ gap: 2 }}>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="navlink" aria-current={l.match(path) ? "page" : undefined}>
          {l.short ? (
            <>
              <span className="long">{l.label}</span>
              <span className="short">{l.short}</span>
            </>
          ) : (
            l.label
          )}
        </Link>
      ))}
    </nav>
  );
}
