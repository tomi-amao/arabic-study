"use client";
import { useEffect, useMemo, useState } from "react";
import type { Sentence } from "@/lib/types";
import { type MySentence, useMine } from "@/lib/mine";
import Practice from "./Practice";
import SentenceForm from "./SentenceForm";
import { Answer, Notes, Words } from "./Breakdown";
import Backup from "../components/Backup";

type Tab = "practise" | "all" | "add";

export const fromMine = (m: MySentence): Sentence => ({
  id: m.id,
  en: m.en,
  ar: m.ar,
  tr: m.tr || undefined,
  female: m.female,
  words: m.words?.length ? m.words : undefined,
  notes: m.notes?.split(/\n+/).map((n) => n.trim()).filter(Boolean),
  mine: true,
});

export default function Sentences({ lessonSentences }: { lessonSentences: Sentence[] }) {
  const [tab, setTab] = useState<Tab>("practise");
  const [mine, setMine] = useMine("sentences");
  const [results] = useMine("results");
  const [editing, setEditing] = useState<MySentence | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t === "all" || t === "add") setTab(t);
  }, []);

  const all = useMemo(() => [...lessonSentences, ...(mine ?? []).map(fromMine)], [lessonSentences, mine]);
  const got = all.filter((s) => results?.[s.id]).length;

  const go = (t: Tab) => {
    setTab(t);
    if (t !== "add") setEditing(null);
    history.replaceState(null, "", t === "practise" ? "/sentences" : `/sentences?tab=${t}`);
  };

  return (
    <div className="tone-teal">
      <h1>Sentences</h1>
      <p className="muted" style={{ marginTop: 0, maxWidth: "65ch" }}>
        Translate whole sentences, like in your lessons. Write the Arabic yourself or build it from word tiles, then compare with the answer from
        your lesson notes. Add the new sentences you translate with your teacher.
      </p>
      <div className="row" style={{ justifyContent: "space-between", margin: "14px 0" }}>
        <div className="seg" role="tablist" aria-label="Sentences">
          {(
            [
              ["practise", "Practise"],
              ["all", `All (${all.length})`],
              ["add", editing ? "Edit sentence" : "Add a sentence"],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} aria-pressed={tab === id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </div>
        {results && (
          <span className="small muted">
            {got} of {all.length} translated correctly
          </span>
        )}
      </div>

      {tab === "practise" && <Practice all={all} results={results ?? {}} onAdd={() => go("add")} />}

      {tab === "all" && (
        <>
          <ol className="st-list">
            {all.map((s, n) => (
              <li key={s.id} className="panel st-item">
                <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                  <span className="small muted">
                    {s.mine ? "Your sentence" : `Sentence ${n + 1}`}
                    {results?.[s.id] && <span className="st-done"> · ✓ got it</span>}
                  </span>
                  <span className="row" style={{ gap: 4 }}>
                    {s.female && <span className="tag">to a woman</span>}
                    {s.tags?.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </span>
                </div>
                <p className="st-en">{s.en}</p>
                <Answer s={s} />
                {(s.words || s.notes || s.fixes) && (
                  <details className="st-more">
                    <summary className="small">Word by word{s.notes || s.fixes ? " and notes" : ""}</summary>
                    <Words s={s} />
                    <Notes s={s} />
                  </details>
                )}
                {s.mine && (
                  <div className="row" style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => {
                        setEditing(mine!.find((m) => m.id === s.id) ?? null);
                        go("add");
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => {
                        if (confirm("Delete this sentence?")) setMine(mine!.filter((m) => m.id !== s.id));
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <Backup />
        </>
      )}

      {tab === "add" && (
        <SentenceForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={(s) => {
            const list = mine ?? [];
            setMine(list.some((m) => m.id === s.id) ? list.map((m) => (m.id === s.id ? s : m)) : [...list, s]);
            setEditing(null);
            go("all");
          }}
          onCancel={editing ? () => go("all") : undefined}
        />
      )}
    </div>
  );
}
