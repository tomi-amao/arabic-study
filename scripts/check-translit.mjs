// Checks that every piece of Arabic on the site comes with a transliteration, and that every
// transliteration can be hidden by the "Hide transliteration" switch.
// Runs before every build (npm run build) and on its own with: npm run check:translit
//
// It fails when:
//   - a lesson phrase, flashcard, table cell, verb form, example, sentence, word or homework line
//     has Arabic but no transliteration;
//   - a page shows transliteration without the <Tr> component (a hand-written className="tr"),
//     or gives <Tr> an inline style, which the switch cannot override;
//   - the CSS rule that hides transliteration loses its !important.

import { readFileSync, readdirSync, statSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LETTER = /[\u0621-\u064A\u0671-\u06D3]/; // Arabic letters, not digits or punctuation
const empty = (s) => typeof s !== "string" || s.trim() === "" || s.trim() === "—";

// ── Load the content files (TypeScript) without a build step ──
const tmp = mkdtempSync(join(tmpdir(), "translit-"));
async function load(rel) {
  const src = readFileSync(join(root, rel), "utf8");
  const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  if (/^\s*import\s(?!type)/m.test(out)) throw new Error(`${rel} imports other modules at runtime; teach check-translit.mjs to load it`);
  const file = join(tmp, rel.replace(/[\\/]/g, "_") + ".mjs");
  writeFileSync(file, out);
  return import(pathToFileURL(file).href);
}

try {
  const { lessons } = await load("lib/content/lessons.ts");
  const { sentences } = await load("lib/content/sentences.ts");
  const vocabMod = await load("lib/content/vocab.ts");
  const hwMod = await load("lib/content/homework.ts");
  const verbData = JSON.parse(readFileSync(join(root, "lib/content/verbs.json"), "utf8"));

  // ── Lessons ──
  for (const l of lessons) {
    const at = `lessons.ts "${l.slug}"`;
    if (empty(l.tr)) fail(at, `title ${l.ar} has no tr`);
    for (const s of l.sections) {
      const sec = `${at} / "${s.title ?? s.kind}"`;
      if (s.kind === "phrases" || s.kind === "days")
        for (const p of s.items) if (empty(p.tr)) fail(sec, `${p.ar} has no tr`);
      if (s.kind === "table") {
        const kinds = s.cols.map((c) => c.kind);
        const hasTrCol = kinds.includes("tr") || kinds.includes("artr");
        s.rows.forEach((row, i) =>
          row.forEach((v, j) => {
            const k = kinds[j];
            if (k === "artr" && v !== "—" && empty(v.split("|")[1])) fail(sec, `row ${i + 1}: "${v}" needs "Arabic|transliteration"`);
            if (k === "ar" && !hasTrCol && !empty(v) && LETTER.test(v)) fail(sec, `"${v}" is in an "ar" column with no transliteration column (use at(...) and "Arabic|tr")`);
            if (k === "tr" && empty(v) && row.some((c) => LETTER.test(c))) fail(sec, `row ${i + 1} has an empty transliteration cell`);
            if (k === "text" && LETTER.test(v) && !v.includes("{{")) fail(sec, `"${v}" has Arabic but no {{transliteration}}`);
          }),
        );
      }
    }
    for (const c of l.cards ?? []) if (empty(c.tr)) fail(`${at} / cards`, `${c.ar} has no tr`);
  }

  // ── Verbs ──
  verbData.pronouns.forEach((p) => empty(p.tr) && fail("verbs.json pronouns", `${p.ar} has no tr`));
  for (const v of verbData.verbs) {
    const at = `verbs.json "${v.slug}"`;
    if (empty(v.tr)) fail(at, `headword ${v.ar} has no tr`);
    for (const k of ["past", "pres", "cmd"]) v[k].forEach((r, i) => empty(r.tr) && fail(at, `${k}[${i}] ${r.gulf} has no tr`));
    v.examples.forEach((e) => empty(e.tr) && fail(at, `example ${e.gulf} has no tr`));
  }

  // ── Sentences and vocabulary ──
  for (const s of sentences) {
    if (empty(s.tr)) fail(`sentences.ts "${s.id}"`, `${s.ar} has no tr`);
    (s.words ?? []).forEach((w) => empty(w.tr) && fail(`sentences.ts "${s.id}" words`, `${w.ar} has no tr`));
  }
  for (const [name, list] of Object.entries(vocabMod))
    if (Array.isArray(list)) list.forEach((w) => w?.ar && empty(w.tr) && fail(`vocab.ts ${name}`, `${w.ar} has no tr`));

  // ── Homework ──
  const { homework, CONJ_ROWS, PRONOUN_TR, TENSE_TR } = hwMod;
  for (const r of CONJ_ROWS) {
    if (empty(r.tr)) fail("homework.ts CONJ_ROWS", `${r.ar} has no tr`);
    r.persons.forEach((p) => empty(PRONOUN_TR[p]) && fail("homework.ts PRONOUN_TR", `add ${p}`));
  }
  for (const h of homework) {
    const at = `homework.ts "${h.id}"`;
    if (empty(h.tr)) fail(at, "title has no tr");
    if (empty(h.example.tr)) fail(at, "example verb has no tr");
    h.example.lines.forEach((l) => empty(l.tr) && fail(at, `example line ${l.tense} has no tr`));
    for (const part of ["conj", "translate", "build"]) if (empty(h[part].tr)) fail(at, `${part} instructions have no tr`);
    h.conj.verbs.forEach((v) => empty(v.tr) && fail(at, `verb ${v.ar} has no tr`));
    for (const b of h.build.items) {
      if (empty(h.conj.verbs.find((v) => v.ar === b.verb)?.tr)) fail(at, `build ${b.id}: ${b.verb} is not in the conjugation list, so it has no tr`);
      if (empty(PRONOUN_TR[b.pronoun])) fail("homework.ts PRONOUN_TR", `add ${b.pronoun}`);
      if (empty(TENSE_TR[b.tense])) fail("homework.ts TENSE_TR", `add ${b.tense}`);
    }
  }

  // ── Units (lib/data.ts imports JSON, so it is read as text; the Unit type makes tr required) ──
  const data = readFileSync(join(root, "lib/data.ts"), "utf8");
  for (const m of data.matchAll(/\{\s*id: "([^"]+)", title: "[^"]*", ar: "[^"]*",([^\n]*)/g))
    if (!/tr: "[^"]+"/.test(m[2])) fail(`data.ts unit "${m[1]}"`, "has no tr");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

// ── Page code: transliteration must go through <Tr> ──
function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(tsx|ts)$/.test(name)) yield p;
  }
}
for (const file of files(join(root, "app"))) {
  const rel = relative(root, file);
  if (rel.endsWith(join("components", "Tr.tsx"))) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (/className=(["'`{])[^"'`}]*(?<![\w-])tr(?![\w-])/.test(line)) fail(`${rel}:${i + 1}`, 'hand-written className "tr": use <Tr> so the switch can hide it');
      if (/<Tr\b[^>]*\bstyle=/.test(line)) fail(`${rel}:${i + 1}`, "<Tr> with an inline style: use <Tr block> or a class instead");
    });
}
const css = readFileSync(join(root, "app/globals.css"), "utf8");
if (!/html\.hide-tr \.tr\s*\{\s*display:\s*none\s*!important;?\s*\}/.test(css)) fail("app/globals.css", 'keep "html.hide-tr .tr { display: none !important; }"');

if (problems.length) {
  console.error(`\nTransliteration check failed (${problems.length}):\n`);
  for (const p of problems) console.error("  ✗ " + p);
  console.error("\nEvery Arabic word or sentence needs a transliteration (tr). See README, Content.\n");
  process.exit(1);
}
console.log("Transliteration check passed.");
