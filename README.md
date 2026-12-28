# Arabic Study

Study companion for Gulf / Saudi Arabic lessons, with the Fusha (MSA) equivalent alongside.
Next.js 15 (App Router), fully statically generated.

```bash
npm install
npm run dev
```

## Pages

- `/`: topics in study order, with visited lessons and cards learned
- `/learn/[slug]`: lesson pages (pronouns, possessives, prepositions, question words, time, how verbs work, meals)
- `/verbs/[slug]`: full conjugation (past / present / future / command), Gulf + Fusha toggle, notes and example sentences
- `/practice`: flashcards by topic or by page, Arabic → English or reverse, "Again / Got it" tracking
- `/quiz`: multiple-choice quiz by topic
- `/sentences`: sentence translation practice (write it, or build it from word tiles), checked word by word against the lesson answer; add your own sentences
- `/vocab`: every word learned so far, searchable in English, Arabic (vowel marks optional) or transliteration; add your own words
- `/homework`: teacher homework to fill in on the site (answers autosave in the browser), with a print / save-as-PDF layout to hand in

Progress, and the sentences and words you add, are stored in the browser (localStorage) only. The Back up / Restore buttons save them to a file. Pronunciation uses the Web Speech API (`ar-SA`).

## Content

All content is data, separate from the UI:

- `lib/content/lessons.ts`: lesson pages, built from typed sections (`table`, `phrases`, `note`, `tips`, `days`). `note` with `tone: "fix"` marks corrections to the lesson notes.
- `lib/content/verbs.json`: verb conjugations, notes and example sentences.
- `lib/content/homework.ts`: homework sheets (conjugation grid, translation, sentence building).
- `lib/content/sentences.ts`: translated sentences from lessons, with word-by-word glosses, notes and things to check (`fixes`).
- `lib/content/vocab.ts`: words not already on a lesson page. `lib/vocab.ts` merges these with lesson phrases and verbs into the vocabulary list.
- `lib/data.ts`: topic (unit) order, study path, and the flashcard deck (built from lesson `cards`, every `phrases` section, and each verb).

To add a lesson: add it to `lessons.ts`, then list its slug under a unit in `lib/data.ts`.

### Transliteration

Every Arabic word or sentence needs a transliteration (`tr`), so the "Hide transliteration" switch has something to hide and nothing is left without one:

- phrases, cards, verb forms, examples, sentences and words: a `tr` field;
- table cells: an `at(...)` column with `"Arabic|transliteration"`, or a `tr()` column;
- Arabic inside English text (table text cells, notes): write the transliteration as `{{like this}}`.

In page code, show transliteration only with `<Tr>` (`app/components/Tr.tsx`), never a hand-written `className="tr"` or an inline style on it.
`npm run check:translit` checks all of this, and it runs automatically before every `npm run build`, so a deploy with a missing transliteration fails with a list of what to fix.
