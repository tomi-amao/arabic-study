import type { Sentence } from "@/lib/types";
import Ar from "../components/Ar";
import Rich from "../components/Rich";
import Speak from "../components/Speak";

/** The Arabic answer, read aloud, with transliteration. */
export function Answer({ s, big = false }: { s: Pick<Sentence, "ar" | "tr">; big?: boolean }) {
  return (
    <div className="st-answer">
      <div>
        <Ar className={big ? "st-ar big" : "st-ar"}>{s.ar}</Ar>
        <Speak text={s.ar} label="Read the sentence aloud" />
      </div>
      {s.tr && <div className="tr">{s.tr}</div>}
    </div>
  );
}

/** Word-by-word glosses, laid out right to left like the sentence. */
export function Words({ s }: { s: Pick<Sentence, "words"> }) {
  if (!s.words?.length) return null;
  return (
    <ol className="st-words" dir="rtl" aria-label="Word by word">
      {s.words.map((w, i) => (
        <li key={i}>
          <Ar>{w.ar}</Ar>
          {w.tr && <span className="tr" dir="ltr">{w.tr}</span>}
          <span className="st-gloss" dir="ltr">{w.en}</span>
        </li>
      ))}
    </ol>
  );
}

export function Notes({ s }: { s: Pick<Sentence, "notes" | "fixes"> }) {
  return (
    <>
      {!!s.notes?.length && (
        <ul className="tips st-notes">
          {s.notes.map((n, i) => (
            <li key={i}>
              <Rich text={n} />
            </li>
          ))}
        </ul>
      )}
      {s.fixes?.map((f, i) => (
        <div key={i} className="callout fix">
          <h3>Check with your teacher</h3>
          <p>
            <Rich text={f} />
          </p>
        </div>
      ))}
    </>
  );
}
