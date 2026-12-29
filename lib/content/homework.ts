// Homework sheets from your teacher. Answers are typed on the site and saved
// in the browser; the page prints cleanly so it can be handed in.

export type ConjVerb = { ar: string; tr: string; en: string; slug?: string };
export type Prompt = { id: string; text: string; note?: string };
export type Build = { id: string; verb: string; pronoun: string; tense: string };

export type Homework = {
  id: string;
  title: string;
  ar: string;
  tr: string;
  set: string;
  example: { verb: string; tr: string; lines: { tense: string; text: string; tr: string }[] };
  conj: { title: string; ar: string; tr: string; verbs: ConjVerb[] };
  translate: { title: string; ar: string; tr: string; items: Prompt[] };
  build: { title: string; ar: string; tr: string; items: Build[] };
};

/** The persons the conjugation exercise asks for, per tense. */
export const CONJ_ROWS = [
  { key: "past", label: "Past", ar: "الماضي", tr: "al-māḍi", persons: ["أنا", "هو", "هي"] },
  { key: "pres", label: "Present", ar: "المضارع", tr: "al-muḍāriʿ", persons: ["أنا", "هو", "هي"] },
  { key: "fut", label: "Future", ar: "المستقبل", tr: "al-mustaqbal", persons: ["أنا", "هو", "هي"] },
  { key: "cmd", label: "Command", ar: "الأمر", tr: "al-amr", persons: ["أنتَ", "أنتِ"] },
] as const;

export const homework: Homework[] = [
  {
    id: "saudi-verbs-1",
    title: "Verb conjugation & use in Saudi dialect",
    ar: "تصريف الأفعال واستخدامها في اللهجة السعودية",
    tr: "taṣrīf al-afʿāl wa-stikhdāmuhā fi l-lahja as-saʿūdiyya",
    set: "Verbs homework",
    example: {
      verb: "شاف",
      tr: "shāf",
      lines: [
        { tense: "الماضي", text: "أنا شِفْت / هو شاف / هي شافت", tr: "ana shift / huwa shāf / hiya shāfat" },
        { tense: "المضارع", text: "أنا أَشوف / هو يِشوف / هي تِشوف", tr: "ana ashūf / huwa yshūf / hiya tshūf" },
        { tense: "المستقبل", text: "أنا راح أَشوف / هو راح يِشوف / هي راح تِشوف", tr: "ana raḥ ashūf / huwa raḥ yshūf / hiya raḥ tshūf" },
        { tense: "الأمر", text: "أنتَ شوف / أنتِ شوفي", tr: "inta shūf / inti shūfi" },
      ],
    },
    conj: {
      title: "1. Complete the conjugations in Saudi dialect",
      ar: "أولاً: أكمل تصريف الأفعال التالية في الفراغات حسب اللهجة السعودية",
      tr: "awwalan: akmil taṣrīf al-afʿāl at-tāliya fi l-farāghāt ḥasab al-lahja as-saʿūdiyya",
      verbs: [
        { ar: "راح", tr: "rāḥ", en: "to go", slug: "go" },
        { ar: "سَوَّى", tr: "sawwā", en: "to do / make", slug: "make" },
        { ar: "اِشْتَرَى", tr: "ishtarā", en: "to buy", slug: "buy" },
        { ar: "قَرَأ", tr: "qaraʾ", en: "to read", slug: "read" },
        { ar: "كَتَب", tr: "katab", en: "to write", slug: "write" },
        { ar: "تِفَرَّج", tr: "tfarraj", en: "to watch", slug: "watch" },
        { ar: "لِعِب", tr: "liʿib", en: "to play", slug: "play" },
        { ar: "مِشَى", tr: "misha", en: "to walk / leave", slug: "walk" },
        { ar: "دَقّ", tr: "dagg", en: "to call", slug: "call" },
        { ar: "سِمِع", tr: "simiʿ", en: "to hear / listen", slug: "hear" },
      ],
    },
    translate: {
      title: "2. Translate into Saudi dialect",
      ar: "ثانياً: ترجم الجمل التالية إلى اللهجة السعودية",
      tr: "thāniyan: tarjim al-jumal at-tāliya ila l-lahja as-saʿūdiyya",
      items: [
        { id: "t1", text: "If he calls me later, I will tell him that I already left." },
        { id: "t2", text: "She didn't read the message because she was watching a video with her friends." },
        { id: "t3", text: "Yesterday, I bought some stuff and then I went to see the new house." },
        { id: "t4", text: "Why are you always playing games instead of doing your homework?", note: "To a male" },
        { id: "t5", text: "Write your name here quickly, then sit over there and listen to me.", note: "To a female" },
        { id: "t6", text: "He said he will go to the market, but he is still sitting at home doing nothing." },
        { id: "t7", text: "I saw the car you bought, but I didn't hear how much it cost." },
        { id: "t8", text: "She walks to work every single day, but today she will take a taxi." },
        { id: "t9", text: "We were talking about the project when he suddenly called us." },
        { id: "t10", text: "Please make me a cup of tea, and don't read what I wrote on the paper.", note: "To a female" },
      ],
    },
    build: {
      title: "3. Build a full sentence of your own",
      ar: "ثالثاً: كوّن جملة كاملة ومتقدمة من إنشائك باستخدام المعطيات التالية",
      tr: "thālithan: kawwin jumla kāmila wa-mutaqaddima min inshāʾik bi-stikhdām al-muʿṭayāt at-tāliya",
      items: [
        { id: "b1", verb: "مِشَى", pronoun: "أنا", tense: "الماضي" },
        { id: "b2", verb: "دَقّ", pronoun: "هو", tense: "المضارع" },
        { id: "b3", verb: "سِمِع", pronoun: "هي", tense: "المستقبل" },
        { id: "b4", verb: "تِفَرَّج", pronoun: "أنتِ", tense: "الأمر" },
        { id: "b5", verb: "سَوَّى", pronoun: "هو", tense: "الماضي" },
        { id: "b6", verb: "اِشْتَرَى", pronoun: "أنا", tense: "المستقبل" },
        { id: "b7", verb: "قَرَأ", pronoun: "هي", tense: "المضارع" },
        { id: "b8", verb: "كَتَب", pronoun: "أنتَ", tense: "الأمر" },
        { id: "b9", verb: "لِعِب", pronoun: "هو", tense: "الماضي" },
        { id: "b10", verb: "راح", pronoun: "هي", tense: "المستقبل" },
      ],
    },
  },
];

export const TENSE_EN: Record<string, string> = { "الماضي": "past", "المضارع": "present", "المستقبل": "future", "الأمر": "command" };
export const TENSE_TR: Record<string, string> = { "الماضي": "al-māḍi", "المضارع": "al-muḍāriʿ", "المستقبل": "al-mustaqbal", "الأمر": "al-amr" };
/** Transliteration of the pronouns the sheets use. */
export const PRONOUN_TR: Record<string, string> = { "أنا": "ana", "هو": "huwa", "هي": "hiya", "أنتَ": "inta", "أنتِ": "inti" };

/** Every answer field id in a sheet, for progress counting. */
export function fieldIds(h: Homework): string[] {
  return [
    ...h.conj.verbs.flatMap((_, v) => CONJ_ROWS.flatMap((r) => r.persons.map((_, p) => `c${v}-${r.key}-${p}`))),
    ...h.translate.items.map((t) => t.id),
    ...h.build.items.map((b) => b.id),
  ];
}
