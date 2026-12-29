import { Fragment } from "react";
import Tr from "./Tr";

// Arabic runs (letters, marks and the spaces/punctuation between them).
const AR = /([؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿](?:[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿\s\-/،؟]*[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿؟])?)/;

function arabic(text: string, key: string) {
  return text.split(AR).map((part, i) =>
    i % 2 ? (
      <bdi key={`${key}-${i}`} lang="ar" className="ar">
        {part}
      </bdi>
    ) : (
      <Fragment key={`${key}-${i}`}>{part}</Fragment>
    ),
  );
}

/** Inline transliteration written {{like this}}, so the transliteration switch can hide it. */
function translit(text: string, key: string) {
  return text.split(/\{\{(.+?)\}\}/).map((part, i) =>
    i % 2 ? (
      <Tr key={`${key}-r${i}`}>{part}</Tr>
    ) : (
      <Fragment key={`${key}-r${i}`}>{arabic(part, `${key}-${i}`)}</Fragment>
    ),
  );
}

/** Prose with **bold**, {{transliteration}} and inline Arabic wrapped for correct direction. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) =>
        i % 2 ? <strong key={i}>{translit(part, `b${i}`)}</strong> : <Fragment key={i}>{translit(part, `t${i}`)}</Fragment>,
      )}
    </>
  );
}
