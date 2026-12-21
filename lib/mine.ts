"use client";
// Sentences and words the learner adds themselves, plus sentence practice results.
// Stored in this browser only, like the rest of the site's progress.
import { useEffect, useState } from "react";
import type { Chunk } from "./types";

export type MySentence = { id: string; en: string; ar: string; tr?: string; female?: boolean; notes?: string; words?: Chunk[]; added: number };
export type MyWord = { id: string; ar: string; en: string; tr?: string; fusha?: string; topic?: string; added: number };
/** Last result per sentence id: true = got it, false = needs another go. */
export type Results = Record<string, boolean>;

const KEYS = { sentences: "arabic-study:my-sentences", words: "arabic-study:my-words", results: "arabic-study:sentence-results" } as const;
type Key = keyof typeof KEYS;
type Shape = { sentences: MySentence[]; words: MyWord[]; results: Results };
const empty: Shape = { sentences: [], words: [], results: {} };

function read<K extends Key>(k: K): Shape[K] {
  try {
    const raw = localStorage.getItem(KEYS[k]);
    if (raw) return JSON.parse(raw);
  } catch {}
  return empty[k];
}

function write<K extends Key>(k: K, v: Shape[K]) {
  try {
    localStorage.setItem(KEYS[k], JSON.stringify(v));
  } catch {}
  window.dispatchEvent(new Event(`mine:${k}`));
}

/** Live value from storage; null until mounted so server and client markup match. */
export function useMine<K extends Key>(k: K): [Shape[K] | null, (v: Shape[K]) => void] {
  const [v, set] = useState<Shape[K] | null>(null);
  useEffect(() => {
    const sync = () => set(read(k));
    sync();
    window.addEventListener(`mine:${k}`, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(`mine:${k}`, sync);
      window.removeEventListener("storage", sync);
    };
  }, [k]);
  return [v, (next) => write(k, next)];
}

export const newId = (p: string) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function setResult(id: string, got: boolean) {
  write("results", { ...read("results"), [id]: got });
}

/**
 * "word = meaning" lines, the way the lesson notes are written. Either side can come first,
 * and a leading "=" is allowed ("=شي").
 */
export function parseWordLines(text: string): Chunk[] {
  return text
    .split(/\n+/)
    .map((l) => l.trim().replace(/^=\s*/, ""))
    .filter(Boolean)
    .map((l) => {
      const [a, b = ""] = l.split(/\s*[=:]\s*/, 2);
      const arFirst = /[\u0600-\u06FF]/.test(a);
      return arFirst ? { ar: a.trim(), en: b.trim() } : { ar: b.trim(), en: a.trim() };
    })
    .filter((c) => c.ar);
}

export const wordLines = (words?: Chunk[]) => (words ?? []).map((w) => (w.en ? `${w.ar} = ${w.en}` : w.ar)).join("\n");

/** Everything the learner added, as one file they can keep or move to another device. */
export function exportMine() {
  const data = { version: 1, exported: new Date().toISOString(), sentences: read("sentences"), words: read("words"), results: read("results") };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `arabic-study-backup-${data.exported.slice(0, 10)}.json` });
  a.click();
  URL.revokeObjectURL(url);
}

/** Merge a backup in; items with an id already here are kept as they are. */
export async function importMine(file: File): Promise<{ sentences: number; words: number }> {
  const data = JSON.parse(await file.text());
  const merge = <T extends { id: string }>(have: T[], incoming: unknown): T[] => {
    const list = Array.isArray(incoming) ? (incoming as T[]).filter((x) => x && typeof x.id === "string") : [];
    const ids = new Set(have.map((x) => x.id));
    return [...have, ...list.filter((x) => !ids.has(x.id))];
  };
  const s = read("sentences"), w = read("words");
  const ns = merge(s, data.sentences), nw = merge(w, data.words);
  write("sentences", ns);
  write("words", nw);
  if (data.results && typeof data.results === "object") write("results", { ...data.results, ...read("results") });
  return { sentences: ns.length - s.length, words: nw.length - w.length };
}
