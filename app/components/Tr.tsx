import type { ReactNode } from "react";

/**
 * Transliteration. Always use this (never a hand-written `className="tr"`) so the
 * "Hide transliteration" switch in the top bar reaches it. `block` puts it on its own line.
 * Layout goes through classes, not inline styles: an inline `display` would beat the hide rule.
 */
export default function Tr({ children, block = false, className = "" }: { children: ReactNode; block?: boolean; className?: string }) {
  if (children == null || children === "") return null;
  return (
    <span className={`tr${block ? " tr-block" : ""} ${className}`.trim()} lang="ar-Latn" dir="ltr">
      {children}
    </span>
  );
}
