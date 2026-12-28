"use client";
import { useRef, useState } from "react";
import { exportMine, importMine } from "@/lib/mine";

/** Save or restore the sentences and words you added (they only live in this browser). */
export default function Backup() {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  return (
    <div className="panel row st-backup" style={{ justifyContent: "space-between" }}>
      <span className="small muted">Your own sentences and words are saved in this browser only.</span>
      <span className="row">
        <button type="button" className="chip" onClick={exportMine}>
          Back up
        </button>
        <button type="button" className="chip" onClick={() => file.current?.click()}>
          Restore
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            try {
              const n = await importMine(f);
              setMsg(`Added ${n.sentences} sentence${n.sentences === 1 ? "" : "s"} and ${n.words} word${n.words === 1 ? "" : "s"}.`);
            } catch {
              setMsg("That file isn't a backup from this site.");
            }
          }}
        />
      </span>
      {msg && (
        <span className="small" role="status" style={{ width: "100%" }}>
          {msg}
        </span>
      )}
    </div>
  );
}
