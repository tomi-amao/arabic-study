"use client";
import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import type { VocabEntry, VocabKind } from "@/lib/types";
import { normAr, normLatin, sentenceHas } from "@/lib/arabic";
import { type MyWord, newId, useMine } from "@/lib/mine";
import Ar from "../components/Ar";
import Tr from "../components/Tr";
import Speak from "../components/Speak";
import Backup from "../components/Backup";

type Mini = { id: string; ar: string; tr?: string; en: string };
const MY = "My words";
const KINDS: [VocabKind | "all", string][] = [
  ["all", "Everything"],
  ["word", "Words"],
  ["phrase", "Phrases"],
  ["verb", "Verbs"],
];

export default function Vocab({ entries, topics, sentences }: { entries: VocabEntry[]; topics: string[]; sentences: Mini[] }) {
  const [q, setQ] = useState("");
  const query = useDeferredValue(q);
  const [topic, setTopic] = useState<string | null>(null);
  const [kind, setKind] = useState<VocabKind | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<MyWord | null>(null);
  const [myWords, setMyWords] = useMine("words");
  const [mySentences] = useMine("sentences");

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("q");
    if (s) setQ(s);
  }, []);

  // Your own words, plus the new words you listed under your own sentences.
  const mine = useMemo<VocabEntry[]>(
    () => [
      ...(myWords ?? []).map((w) => ({ ...w, topic: w.topic || MY, kind: (w.ar.trim().includes(" ") ? "phrase" : "word") as VocabKind, source: "Added by you", mine: true })),
      ...(mySentences ?? []).flatMap((s) =>
        (s.words ?? []).map((w, n) => ({ id: `${s.id}|w${n}`, ar: w.ar, tr: w.tr, en: w.en || "—", topic: MY, kind: "word" as VocabKind, source: "From your sentence", href: "/sentences?tab=all" })),
      ),
    ],
    [myWords, mySentences],
  );
  const all = useMemo(() => [...entries, ...mine], [entries, mine]);
  const allTopics = mine.length ? [...topics, MY] : topics;
  const allSentences = useMemo(() => [...sentences, ...(mySentences ?? []).map(({ id, ar, tr, en }) => ({ id, ar, tr, en }))], [sentences, mySentences]);

  const shown = useMemo(() => {
    const qa = normAr(query.replace(/[؟?]/g, ""));
    const ql = normLatin(query);
    const filtered = all.filter((e) => (!topic || e.topic === topic) && (kind === "all" || e.kind === kind));
    if (!query.trim()) return filtered;
    const isAr = /[\u0600-\u06FF]/.test(query);
    const rank = (e: VocabEntry) => {
      if (isAr) {
        const forms = e.ar.split(" / ").map((f) => normAr(f.replace(/[؟?!.…]/g, "")));
        const fu = e.fusha ? normAr(e.fusha) : "";
        if (forms.includes(qa)) return 0;
        if (forms.some((f) => f.startsWith(qa))) return 1;
        if (forms.some((f) => f.includes(qa)) || fu.includes(qa)) return 2;
        return -1;
      }
      const en = e.en.toLowerCase();
      const words = en.split(/[^a-z0-9]+/);
      const tr = normLatin(e.tr ?? "");
      if (words.includes(ql) || tr === ql) return 0;
      if (words.some((w) => w.startsWith(ql)) || tr.split(/[ /]+/).some((w) => w.startsWith(ql))) return 1;
      if (en.includes(ql) || tr.includes(ql)) return 2;
      return -1;
    };
    return filtered
      .map((e, n) => ({ e, r: rank(e), n }))
      .filter((x) => x.r >= 0)
      .sort((a, b) => a.r - b.r || a.e.ar.length - b.e.ar.length || a.n - b.n)
      .map((x) => x.e);
  }, [all, query, topic, kind]);

  const counts = useMemo(() => {
    const c = { word: 0, phrase: 0, verb: 0 };
    all.forEach((e) => c[e.kind]++);
    return c;
  }, [all]);

  return (
    <div className="tone-amber">
      <h1>Vocabulary</h1>
      <p className="muted" style={{ marginTop: 0, maxWidth: "65ch" }}>
        Every word and phrase from your lessons so far: {counts.word} words, {counts.phrase} phrases and {counts.verb} verbs. Search in English,
        Arabic (with or without vowel marks) or transliteration.
      </p>

      <div className="panel filters vc-filters">
        <label className="vc-search">
          <span className="sr-only">Search vocabulary</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            className="hw-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: market, سوق, sūq…"
            autoFocus
            dir="auto"
          />
        </label>
        <div className="row" role="group" aria-label="Kind">
          {KINDS.map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={kind === id} onClick={() => setKind(id)}>
              {label}
            </button>
          ))}
        </div>
        <details>
          <summary className="small">Topic{topic ? `: ${topic}` : ""}</summary>
          <div className="row" role="group" aria-label="Topic" style={{ marginTop: 8 }}>
            <button type="button" className="chip" aria-pressed={!topic} onClick={() => setTopic(null)}>
              All topics
            </button>
            {allTopics.map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? null : t)}>
                {t}
              </button>
            ))}
          </div>
        </details>
      </div>

      <div className="row" style={{ justifyContent: "space-between", margin: "16px 0 8px" }}>
        <span className="small muted" role="status">
          {shown.length === all.length ? `${all.length} entries` : `${shown.length} of ${all.length} entries`}
        </span>
        <button type="button" className="btn" onClick={() => { setEditing(null); setAdding(!adding); }}>
          {adding ? "Close" : "+ Add a word"}
        </button>
      </div>

      {(adding || editing) && (
        <WordForm
          key={editing?.id ?? "new"}
          initial={editing}
          topics={allTopics}
          onSave={(w) => {
            const list = myWords ?? [];
            setMyWords(list.some((x) => x.id === w.id) ? list.map((x) => (x.id === w.id ? w : x)) : [...list, w]);
            setAdding(false);
            setEditing(null);
          }}
          onCancel={() => {
            setAdding(false);
            setEditing(null);
          }}
        />
      )}

      {shown.length === 0 ? (
        <div className="panel empty">
          <p>No match for “{query}”. Not learned yet, or spelled differently?</p>
          <button type="button" className="btn primary" onClick={() => setAdding(true)}>
            Add it as a new word
          </button>
        </div>
      ) : (
        <ul className="phrases vc-list">
          {shown.slice(0, 400).map((e) => {
            const isOpen = open === e.id;
            const seen = isOpen ? allSentences.filter((s) => sentenceHas(s.ar, e.ar)) : [];
            return (
              <li key={e.id} className="vc-item">
                <div className="vc-main">
                  <div className="vc-en">
                    <span className="en">{e.en}</span>
                    <span className="vc-meta">
                      <span className="tag">{e.topic}</span>
                      {e.href ? (
                        <Link href={e.href} className="small">
                          {e.source}
                        </Link>
                      ) : (
                        <span className="small muted">{e.source}</span>
                      )}
                    </span>
                  </div>
                  <div className="arside">
                    <div>
                      <Ar>{e.ar}</Ar>
                      <Speak text={e.ar.replace(/^ـ/, "")} />
                    </div>
                    <Tr block>{e.tr}</Tr>
                    {e.fusha && (
                      <div className="fusha">
                        <span className="tag">Fusha</span> <Ar>{e.fusha}</Ar>
                      </div>
                    )}
                  </div>
                </div>
                <div className="row vc-actions">
                  <button type="button" className="toggle" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)}>
                    {isOpen ? "Hide sentences" : "Find in my sentences"}
                  </button>
                  {e.mine && myWords?.some((w) => w.id === e.id) && (
                    <>
                      <button type="button" className="toggle" onClick={() => { setAdding(false); setEditing(myWords!.find((w) => w.id === e.id)!); }}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="toggle"
                        onClick={() => {
                          if (confirm(`Delete ${e.ar}?`)) setMyWords(myWords!.filter((w) => w.id !== e.id));
                        }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
                {isOpen && (
                  <div className="vc-seen">
                    {seen.length === 0 ? (
                      <span className="small muted">Not in any of your translated sentences yet.</span>
                    ) : (
                      <ul>
                        {seen.map((s) => (
                          <li key={s.id}>
                            <Ar>{s.ar}</Ar>
                            <Tr block>{s.tr}</Tr>
                            <div className="small muted">{s.en}</div>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link className="small" href="/sentences?tab=all">
                      All sentences →
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <div style={{ marginTop: 24 }}>
        <Backup />
      </div>
    </div>
  );
}

function WordForm({ initial, topics, onSave, onCancel }: { initial: MyWord | null; topics: string[]; onSave: (w: MyWord) => void; onCancel: () => void }) {
  const [ar, setAr] = useState(initial?.ar ?? "");
  const [en, setEn] = useState(initial?.en ?? "");
  const [tr, setTr] = useState(initial?.tr ?? "");
  const [fusha, setFusha] = useState(initial?.fusha ?? "");
  const [topic, setTopic] = useState(initial?.topic ?? MY);
  const ok = ar.trim() && en.trim();
  return (
    <form
      className="panel st-form"
      style={{ marginBottom: 14 }}
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        onSave({
          id: initial?.id ?? newId("my-w-"),
          ar: ar.trim(),
          en: en.trim(),
          tr: tr.trim() || undefined,
          fusha: fusha.trim() || undefined,
          topic,
          added: initial?.added ?? Date.now(),
        });
      }}
    >
      <h2 style={{ margin: 0 }}>{initial ? "Edit word" : "Add a word"}</h2>
      <div className="vc-formgrid">
        <label>
          <span className="label">Arabic</span>
          <input className="hw-input" lang="ar" dir="rtl" required value={ar} onChange={(e) => setAr(e.target.value)} placeholder="سوق" autoFocus />
        </label>
        <label>
          <span className="label">English</span>
          <input className="hw-input" required value={en} onChange={(e) => setEn(e.target.value)} placeholder="market" />
        </label>
        <label>
          <span className="label">How it sounds (optional)</span>
          <input className="hw-input" value={tr} onChange={(e) => setTr(e.target.value)} placeholder="sūq" />
        </label>
        <label>
          <span className="label">Fusha (optional)</span>
          <input className="hw-input" lang="ar" dir="rtl" value={fusha} onChange={(e) => setFusha(e.target.value)} />
        </label>
        <label>
          <span className="label">Topic</span>
          <select className="hw-input" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {[...new Set([MY, ...topics])].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="row">
        <button type="submit" className="btn primary" disabled={!ok}>
          {initial ? "Save" : "Add word"}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
