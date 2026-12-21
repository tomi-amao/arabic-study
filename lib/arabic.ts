// Text helpers for comparing and searching Arabic the way a learner types it:
// without vowel marks, with or without hamza, ة or ه, ى or ي.

const MARKS = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g; // harakat, shadda, dagger alif, tatweel
const PUNCT = /[.,!?؟،؛;:"“”'‘’()«»…\-–—/]/g;

/** Strip vowels and fold letter variants so "أَمْس" and "امس" compare equal. */
export function normAr(s: string): string {
  return s
    .replace(MARKS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

/** Fold Latin transliteration: "ṣadīq", "sadiq" and "Sadeeq"-ish typing get closer. */
export function normLatin(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ʿʾ'’`-]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Comparable word list. A lone و is joined to the next word, so "و انا" equals "وانا". */
export function arTokens(s: string): string[] {
  const raw = normAr(s.replace(PUNCT, " ")).split(" ").filter(Boolean);
  const out: string[] = [];
  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === "و" && i + 1 < raw.length) out.push("و" + raw[++i]);
    else out.push(raw[i]);
  }
  return out;
}

/** Display words of a sentence (punctuation kept on the word it follows). */
export function arWords(s: string): string[] {
  const raw = s.split(/\s+/).filter((w) => w && !/^[.,!?؟،؛]+$/.test(w));
  const out: string[] = [];
  for (let i = 0; i < raw.length; i++) out.push(raw[i] === "و" && i + 1 < raw.length ? `و ${raw[++i]}` : raw[i]);
  return out;
}

export type DiffPart = { word: string; ok: boolean };

/**
 * Word-level comparison of an attempt with the model answer (longest common subsequence).
 * `model` marks each model word found / missing; `extra` is what the attempt added.
 */
export function compare(attempt: string, model: string) {
  const a = arTokens(attempt);
  const shown = arWords(model);
  const m = shown.map((w) => arTokens(w).join(" "));
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array(m.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = m.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === m[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const okModel = new Array(m.length).fill(false);
  const okAttempt = new Array(a.length).fill(false);
  for (let i = 0, j = 0; i < a.length && j < m.length; ) {
    if (a[i] === m[j]) {
      okModel[j] = okAttempt[i] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const matched = okModel.filter(Boolean).length;
  return {
    model: shown.map((word, j): DiffPart => ({ word, ok: okModel[j] })),
    extra: arTokens(attempt).filter((_, i) => !okAttempt[i]),
    score: m.length ? matched / m.length : 0,
    exact: matched === m.length && a.length === m.length,
  };
}

const PREFIXES = ["وبال", "وال", "بال", "لل", "ال", "و", "ل", "ب"];

/** Does a sentence use this word? Allows و / لـ / بـ / الـ in front and endings after. */
export function sentenceHas(sentence: string, word: string): boolean {
  const toks = arTokens(sentence);
  if (word.startsWith("ـ")) {
    const end = normAr(word.slice(1));
    return toks.some((t) => t.endsWith(end) && t.length > end.length + 1);
  }
  const forms = word.split(" / ").map(normAr).filter(Boolean);
  const text = toks.join(" ");
  return forms.some((f) => {
    if (f.includes(" ")) return text.includes(f);
    const stem = f.endsWith("ه") && f.length > 2 ? f.slice(0, -1) + "ت" : f;
    return toks.some((t) => {
      const bases = [t, ...PREFIXES.filter((p) => t.startsWith(p) && t.length - p.length >= (p === "و" ? 2 : 3)).map((p) => t.slice(p.length))];
      return bases.some((b) => b === f || (f.length >= 3 && (b.startsWith(f) || b.startsWith(stem)) && b.length - f.length <= 3));
    });
  });
}
