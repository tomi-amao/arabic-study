import { normAr } from "./arabic";
import { extraVocab } from "./content/vocab";
import { lessons, units, unitOfLesson, verbs } from "./data";
import type { Phrase, VocabEntry, VocabKind } from "./types";

// Everything learned so far, as one searchable list: lesson flashcards and phrases,
// verbs, and the extra words in lib/content/vocab.ts. One entry per Arabic word.

const kindOf = (ar: string): VocabKind =>
  ar.split(" / ")[0].replace(/[؟?!.،…]/g, "").trim().split(/\s+/).length <= 1 ? "word" : "phrase";

export const vocab: VocabEntry[] = (() => {
  const out: VocabEntry[] = [];
  const at = new Map<string, number>();
  const add = (e: VocabEntry) => {
    const key = normAr(e.ar.replace(/[؟?!.…]/g, ""));
    const i = at.get(key);
    if (i === undefined) {
      at.set(key, out.length);
      out.push(e);
    } else {
      // Keep the first entry, but fill in anything it lacks.
      const o = out[i];
      out[i] = { ...o, tr: o.tr || e.tr, fusha: o.fusha || e.fusha };
    }
  };

  for (const l of lessons) {
    const topic = unitOfLesson(l.slug).title;
    const items: Phrase[] = [...(l.cards ?? []), ...l.sections.flatMap((s) => (s.kind === "phrases" || s.kind === "days" ? s.items : []))];
    for (const p of items) {
      if (!/[\u0600-\u06FF]/.test(p.ar) || /^[٠-٩]+$/.test(p.ar)) continue; // skip bare digits
      add({ id: `${l.slug}|${p.ar}`, ar: p.ar, tr: p.tr, en: p.en, fusha: p.fusha, topic, kind: kindOf(p.ar), source: l.title, href: `/learn/${l.slug}` });
    }
  }
  const verbTopic = units.find((u) => u.id === "verbs")!.title;
  for (const v of verbs) {
    add({ id: `verb|${v.slug}`, ar: v.ar, tr: [v.past[3].tr, v.pres[3].tr].filter(Boolean).join(" / "), en: v.en, fusha: v.past[3].fusha, topic: verbTopic, kind: "verb", source: `${v.en} (${v.ar})`, href: `/verbs/${v.slug}` });
  }
  for (const w of extraVocab) {
    add({ ...w, id: `extra|${w.ar}`, kind: w.kind ?? kindOf(w.ar), source: "Sentence lessons & examples" });
  }
  return out;
})();

/** Topics in the order they appear in the course, then any extra ones. */
export const vocabTopics: string[] = [...new Set([...units.map((u) => u.title), ...vocab.map((v) => v.topic)])].filter((t) =>
  vocab.some((v) => v.topic === t),
);
