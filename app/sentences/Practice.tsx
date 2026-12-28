"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Sentence } from "@/lib/types";
import { arWords, compare } from "@/lib/arabic";
import { type Results, setResult } from "@/lib/mine";
import { shuffle } from "../components/UnitPicker";
import Ar from "../components/Ar";
import Tr from "../components/Tr";
import { Answer, Notes, Words } from "./Breakdown";

type Dir = "en" | "ar";
type Mode = "write" | "build";
type Source = "all" | "lessons" | "mine";

const clean = (w: string) => w.replace(/[.,!?؟،؛]+$/g, "");

export default function Practice({ all, results, onAdd }: { all: Sentence[]; results: Results; onAdd: () => void }) {
  const [dir, setDir] = useState<Dir>("en");
  const [mode, setMode] = useState<Mode>("write");
  const [source, setSource] = useState<Source>("all");
  const [onlyNew, setOnlyNew] = useState(false);
  const [order, setOrder] = useState<string[] | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState({ got: 0, missed: [] as string[] });

  const hasMine = all.some((s) => s.mine);
  const pool = useMemo(
    () => all.filter((s) => (source === "all" || (source === "mine") === !!s.mine) && (!onlyNew || !results[s.id])),
    // results only matter for the filter when it is switched on
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [all, source, onlyNew],
  );

  const start = useCallback((ids?: string[]) => {
    setOrder(ids ?? pool.map((s) => s.id));
    setI(0);
    setScore({ got: 0, missed: [] });
  }, [pool]);

  useEffect(() => start(), [start]);

  const byId = useMemo(() => new Map(all.map((s) => [s.id, s])), [all]);
  const s = order && i < order.length ? byId.get(order[i]) : undefined;

  const next = (got: boolean) => {
    if (!s) return;
    setResult(s.id, got);
    setScore((c) => (got ? { ...c, got: c.got + 1 } : { ...c, missed: [...c.missed, s.id] }));
    setI((n) => n + 1);
  };

  return (
    <>
      <div className="panel filters">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="seg" role="group" aria-label="Translate from">
            <button type="button" aria-pressed={dir === "en"} onClick={() => setDir("en")}>
              English → Arabic
            </button>
            <button type="button" aria-pressed={dir === "ar"} onClick={() => setDir("ar")}>
              Arabic → English
            </button>
          </div>
          {dir === "en" && (
            <div className="seg" role="group" aria-label="How to answer">
              <button type="button" aria-pressed={mode === "write"} onClick={() => setMode("write")}>
                Write it
              </button>
              <button type="button" aria-pressed={mode === "build"} onClick={() => setMode("build")}>
                Build from tiles
              </button>
            </div>
          )}
        </div>
        <div className="row" style={{ justifyContent: "space-between" }}>
          {hasMine ? (
            <div className="row" role="group" aria-label="Which sentences">
              {(
                [
                  ["all", "All"],
                  ["lessons", "From lessons"],
                  ["mine", "Mine"],
                ] as [Source, string][]
              ).map(([id, label]) => (
                <button key={id} type="button" className="chip" aria-pressed={source === id} onClick={() => setSource(id)}>
                  {label}
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          <label className="row small" style={{ gap: 6 }}>
            <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} />
            Skip ones I've got right
          </label>
        </div>
      </div>

      <div className="stage">
        {order === null ? null : !s ? (
          <div className="panel empty" style={{ width: "100%", maxWidth: 640 }}>
            {order.length === 0 ? (
              <>
                <p>Nothing to practise here. Untick “Skip ones I've got right”, or add a new sentence from your lesson.</p>
                <button type="button" className="btn primary" onClick={onAdd}>
                  Add a sentence
                </button>
              </>
            ) : (
              <>
                <p className="score">
                  {score.got}/{order.length}
                </p>
                <p>{score.missed.length ? `${score.missed.length} to go over again.` : "Every sentence right. Nice work."}</p>
                <div className="row" style={{ justifyContent: "center" }}>
                  {score.missed.length > 0 && (
                    <button type="button" className="btn primary" onClick={() => start(score.missed)}>
                      Redo the {score.missed.length} I missed
                    </button>
                  )}
                  <button type="button" className="btn" onClick={() => start(shuffle(pool.map((p) => p.id)))}>
                    Start again, shuffled
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="q st-q">
            <div className="meta" style={{ maxWidth: "none" }}>
              <span>
                Sentence {i + 1} of {order.length}
              </span>
              <span className="row" style={{ gap: 4 }}>
                {s.female && <span className="tag">to a woman</span>}
                {s.mine && <span className="tag">yours</span>}
              </span>
            </div>
            <Card key={`${s.id}-${dir}-${mode}`} s={s} dir={dir} mode={mode} onNext={next} />
          </div>
        )}
      </div>
    </>
  );
}

function Card({ s, dir, mode, onNext }: { s: Sentence; dir: Dir; mode: Mode; onNext: (got: boolean) => void }) {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const tiles = useMemo(() => shuffle(arWords(s.ar).map(clean)), [s.ar]);

  const attempt = mode === "build" && dir === "en" ? picked.map((n) => tiles[n]).join(" ") : text;
  const result = useMemo(() => (checked && dir === "en" ? compare(attempt, s.ar) : null), [checked, dir, attempt, s.ar]);

  return (
    <>
      <div className="prompt st-prompt">
        {dir === "en" ? (
          <p className="st-en big">{s.en}</p>
        ) : (
          <Answer s={s} big />
        )}
      </div>

      {!checked && (
        <div className="st-work">
          {dir === "en" && mode === "build" ? (
            <>
              <div className="st-line" dir="rtl" aria-label="Your sentence" aria-live="polite">
                {picked.length === 0 && <span className="muted small" dir="ltr">Tap the words below in order.</span>}
                {picked.map((n, k) => (
                  <button key={k} type="button" className="st-tile on" onClick={() => setPicked(picked.filter((_, j) => j !== k))} aria-label={`Remove ${tiles[n]}`}>
                    <Ar>{tiles[n]}</Ar>
                  </button>
                ))}
              </div>
              <div className="st-bank" dir="rtl">
                {tiles.map((w, n) => (
                  <button key={n} type="button" className="st-tile" disabled={picked.includes(n)} onClick={() => setPicked([...picked, n])}>
                    <Ar>{w}</Ar>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <label className="sr-only" htmlFor="st-answer">
                Your translation
              </label>
              <textarea
                id="st-answer"
                className="hw-input hw-long st-input"
                lang={dir === "en" ? "ar" : "en"}
                dir={dir === "en" ? "rtl" : "ltr"}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={dir === "en" ? "اكتب الجملة هنا…" : "Write it in English…"}
                autoFocus
              />
              {dir === "en" && (
                <p className="small muted" style={{ margin: 0 }}>
                  No need for vowel marks or hamzas: امس and أَمْس count as the same word. No Arabic keyboard? Use “Build from tiles”.
                </p>
              )}
              {hint && s.words && (
                <div className="st-hint">
                  <span className="label">Words you'll need</span>
                  <div className="row" dir="rtl" style={{ marginTop: 6 }}>
                    {[...new Map(s.words.map((w) => [w.ar, w])).values()]
                      .sort((a, b) => a.en.localeCompare(b.en))
                      .map((w) => (
                        <span key={w.ar} className="st-hintword">
                          <Ar>{w.ar}</Ar> <Tr>{w.tr}</Tr> <span dir="ltr" className="small muted">{w.en}</span>
                        </span>
                      ))}
                  </div>
                </div>
              )}
            </>
          )}
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="row">
              {dir === "en" && mode === "write" && s.words && !hint && (
                <button type="button" className="chip" onClick={() => setHint(true)}>
                  Show a hint
                </button>
              )}
              {mode === "build" && dir === "en" && picked.length > 0 && (
                <button type="button" className="chip" onClick={() => setPicked([])}>
                  Clear
                </button>
              )}
            </span>
            <span className="row">
              <button type="button" className="btn" onClick={() => setChecked(true)}>
                Show answer
              </button>
              <button type="button" className="btn primary" disabled={!attempt.trim()} onClick={() => setChecked(true)}>
                Check
              </button>
            </span>
          </div>
        </div>
      )}

      {checked && (
        <div className="st-result">
          {result && attempt.trim() && (
            <div className={`callout ${result.exact ? "st-good" : ""}`}>
              <h3>
                {result.exact
                  ? "Spot on, every word matches."
                  : `${result.model.filter((p) => p.ok).length} of ${result.model.length} words match`}
              </h3>
              {!result.exact && (
                <>
                  <p className="small">The answer from your notes, with the words you got highlighted:</p>
                  <p dir="rtl" className="st-diff">
                    {result.model.map((p, k) => (
                      <span key={k} className={p.ok ? "ok" : "miss"}>
                        <Ar>{p.word}</Ar>{" "}
                      </span>
                    ))}
                  </p>
                  {result.extra.length > 0 && (
                    <p className="small">
                      Not in the answer: <Ar>{result.extra.join("، ")}</Ar>. Different isn't always wrong: word order and synonyms can vary, so
                      compare with the notes below.
                    </p>
                  )}
                </>
              )}
            </div>
          )}
          {dir === "en" ? (
            <>
              {attempt.trim() && (
                <div className="small muted">
                  You wrote: <Ar>{attempt}</Ar>
                </div>
              )}
              <Answer s={s} big />
            </>
          ) : (
            <>
              {attempt.trim() && <div className="small muted">You wrote: {attempt}</div>}
              <p className="st-en big">{s.en}</p>
            </>
          )}
          {(s.words || s.notes || s.fixes) && (
            <details className="st-more" open>
              <summary className="small">Word by word</summary>
              <Words s={s} />
              <Notes s={s} />
            </details>
          )}
          <div className="answers" style={{ maxWidth: "none" }}>
            <button type="button" className="btn bad" onClick={() => onNext(false)}>
              Needs another go
            </button>
            <button type="button" className="btn good" onClick={() => onNext(true)}>
              I got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
