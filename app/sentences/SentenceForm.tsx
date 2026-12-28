"use client";
import { useState } from "react";
import { type MySentence, newId, parseWordLines, wordLines } from "@/lib/mine";

/** Add or edit one of your own sentences. */
export default function SentenceForm({ initial, onSave, onCancel }: { initial: MySentence | null; onSave: (s: MySentence) => void; onCancel?: () => void }) {
  const [en, setEn] = useState(initial?.en ?? "");
  const [ar, setAr] = useState(initial?.ar ?? "");
  const [tr, setTr] = useState(initial?.tr ?? "");
  const [female, setFemale] = useState(initial?.female ?? false);
  const [words, setWords] = useState(wordLines(initial?.words));
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const ok = en.trim() && ar.trim();

  return (
    <form
      className="panel st-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ok) return;
        onSave({
          id: initial?.id ?? newId("my-s-"),
          en: en.trim(),
          ar: ar.trim(),
          tr: tr.trim() || undefined,
          female: female || undefined,
          words: parseWordLines(words),
          notes: notes.trim() || undefined,
          added: initial?.added ?? Date.now(),
        });
      }}
    >
      <h2 style={{ marginTop: 0 }}>{initial ? "Edit your sentence" : "Add a sentence"}</h2>
      <label>
        <span className="label">English</span>
        <textarea className="hw-input hw-long" required value={en} onChange={(e) => setEn(e.target.value)} placeholder="Yesterday, I went to the market with my sister." />
      </label>
      <label>
        <span className="label">Arabic (Gulf / Saudi)</span>
        <textarea className="hw-input hw-long" lang="ar" dir="rtl" required value={ar} onChange={(e) => setAr(e.target.value)} placeholder="أمس أنا رحت السوق مع أختي" />
      </label>
      <label className="hw-check row" style={{ gap: 8 }}>
        <input type="checkbox" checked={female} onChange={(e) => setFemale(e.target.checked)} />
        “You” in this sentence is a woman
      </label>
      <details open={!!(initial?.tr || initial?.words?.length || initial?.notes)}>
        <summary className="small">More (optional): transliteration, word list, notes</summary>
        <div className="st-form" style={{ padding: 0, marginTop: 10 }}>
          <label>
            <span className="label">How it sounds</span>
            <input className="hw-input" value={tr} onChange={(e) => setTr(e.target.value)} placeholder="ams ana ruḥt es-sūq maʿ ukhti" />
          </label>
          <label>
            <span className="label">New words, one per line</span>
            <textarea
              className="hw-input hw-long"
              value={words}
              onChange={(e) => setWords(e.target.value)}
              placeholder={"شي = thing\nأشياء = things\nلوحدي = alone"}
            />
            <span className="small muted">Write them like your notes: Arabic = English. They are added to your vocabulary.</span>
          </label>
          <label>
            <span className="label">Notes from your teacher</span>
            <textarea className="hw-input hw-long" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>
      </details>
      <div className="row">
        <button type="submit" className="btn primary" disabled={!ok}>
          {initial ? "Save changes" : "Add sentence"}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
      <p className="small muted" style={{ margin: 0 }}>
        Saved in this browser. Use “Back up” under All sentences to keep a copy or move it to another device.
      </p>
    </form>
  );
}
