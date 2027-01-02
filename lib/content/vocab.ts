import type { VocabWord } from "../types";

// Words learned in lessons that are not already a flashcard on a lesson page:
// the sentence-translation lessons, and nouns that turned up in lesson examples.
// Lesson flashcards, lesson phrases and verbs are added to the vocabulary automatically (lib/vocab.ts).

const fam = "People & family";
const thing = "Places & things";
const food = "Everyday words";
const desc = "Describing";
const link = "Little words";
const time = "Time";
const verb = "Verbs";

export const extraVocab: VocabWord[] = [
  // People & family
  { ar: "أُمّ", tr: "umm", en: "mother", fusha: "أُمّ", topic: fam },
  { ar: "أُمّي", tr: "ummi", en: "my mother", topic: fam },
  { ar: "أَبو / أَب", tr: "abu / ab", en: "father", fusha: "أَب", topic: fam },
  { ar: "أَبوي", tr: "abūy", en: "my father", fusha: "أَبي", topic: fam },
  { ar: "أُخْت", tr: "ukht", en: "sister", fusha: "أُخْت", topic: fam },
  { ar: "أُخْتي", tr: "ukhti", en: "my sister", topic: fam },
  { ar: "أَخو / أَخ", tr: "akhu / akh", en: "brother", fusha: "أَخ", topic: fam },
  { ar: "أَخوي", tr: "akhūy", en: "my brother", fusha: "أَخي", topic: fam },
  { ar: "أَخوها", tr: "akhūha", en: "her brother", topic: fam },
  { ar: "صَديق", tr: "ṣadīq", en: "friend (male)", topic: fam },
  { ar: "صَديقَة", tr: "ṣadīqa", en: "friend (female)", topic: fam },
  { ar: "أَصْدِقاء", tr: "aṣdiqāʾ", en: "friends (male or mixed)", topic: fam },
  { ar: "صَديقات", tr: "ṣadīqāt", en: "friends (female)", topic: fam },
  { ar: "طالِب", tr: "ṭālib", en: "student (male)", topic: fam },
  { ar: "طالِبَة", tr: "ṭāliba", en: "student (female)", topic: fam },
  { ar: "أَطْفال", tr: "aṭfāl", en: "children", topic: fam },
  { ar: "أَهَل", tr: "ahal", en: "family / your people (everyday word)", fusha: "أَهْل", topic: fam },
  { ar: "عائِلَة", tr: "ʿāʾila", en: "family (more formal)", topic: fam },

  // Places & things
  { ar: "سوق", tr: "sūq", en: "market", topic: thing },
  { ar: "بيت", tr: "bēt", en: "house / home", fusha: "بَيْت / مَنْزِل", topic: thing },
  { ar: "في البيت", tr: "fil-bēt", en: "at home", topic: thing },
  { ar: "غُرْفَة", tr: "ghurfa", en: "room", topic: thing },
  { ar: "مَدْرَسَة", tr: "madrasa", en: "school", topic: thing },
  { ar: "جَوّال", tr: "jawwāl", en: "mobile phone", fusha: "هاتِف", topic: thing },
  { ar: "كِتاب", tr: "kitāb", en: "book", topic: thing },
  { ar: "رِسالَة", tr: "risāla", en: "message / letter", topic: thing },
  { ar: "شَي", tr: "shay", en: "thing / something", fusha: "شَيْء", topic: thing },
  { ar: "أَشْياء", tr: "ashyāʾ", en: "things", topic: thing },
  { ar: "سَيّارَة", tr: "sayyāra", en: "car", topic: thing },
  { ar: "اِسْم", tr: "ism", en: "name", topic: thing },
  { ar: "قَلَم", tr: "qalam", en: "pen", topic: thing },
  { ar: "طاوِلَة", tr: "ṭāwila", en: "table", topic: thing },
  { ar: "كُرْسي", tr: "kursi", en: "chair", topic: thing },
  { ar: "شَنْطَة", tr: "shanṭa", en: "bag", fusha: "حَقيبَة", topic: thing },
  { ar: "مَلابِس", tr: "malābis", en: "clothes", topic: thing },
  { ar: "جَزْمَة", tr: "jazma", en: "shoes", fusha: "حِذاء", topic: thing },
  { ar: "هَدِيَّة", tr: "hadiyya", en: "gift / present", topic: thing },
  { ar: "صَحْن", tr: "ṣaḥn", en: "plate", topic: thing },
  { ar: "جَريدَة", tr: "jarīda", en: "newspaper", fusha: "صَحيفَة", topic: thing },
  { ar: "فِلْم", tr: "film", en: "film", topic: thing },
  { ar: "مُباراة", tr: "mubārāh", en: "match (sport)", topic: thing },
  { ar: "كورَة", tr: "kōra", en: "football", fusha: "كُرَة القَدَم", topic: thing },
  { ar: "تِلْفِزْيون", tr: "tilfizyōn", en: "TV", topic: thing },
  { ar: "باب", tr: "bāb", en: "door", topic: thing },
  { ar: "حَديقَة", tr: "ḥadīqa", en: "garden / park", topic: thing },
  { ar: "دَوام", tr: "dawām", en: "work (working hours)", topic: thing },
  { ar: "خَبَر", tr: "khabar", en: "news (a piece of news)", topic: thing },
  { ar: "فُلوس", tr: "fulūs", en: "money", fusha: "نُقود", topic: thing },
  { ar: "وَقْت", tr: "waqt", en: "time", topic: thing },
  { ar: "مَحَلّ", tr: "maḥall", en: "shop", topic: thing },
  { ar: "بَنْك", tr: "bank", en: "bank", topic: thing },
  { ar: "مَدينَة", tr: "madīna", en: "city", topic: thing },
  { ar: "قِطَّة", tr: "qiṭṭa", en: "cat", topic: thing },
  { ar: "طائِرَة", tr: "ṭāʾira", en: "plane", topic: thing },
  { ar: "اِتِّصال", tr: "ittiṣāl", en: "a (phone) call", topic: thing },
  { ar: "موسيقى", tr: "mūsīqa", en: "music", topic: thing },
  { ar: "أَغاني", tr: "aghāni", en: "songs", topic: thing },
  { ar: "أُغْنِيَة", tr: "ughniya", en: "a song", topic: thing },

  // Food & drink
  { ar: "أَكِل", tr: "akil", en: "food", fusha: "طَعام", topic: food },

  // Describing
  { ar: "جَديد", tr: "jadīd", en: "new", topic: desc },
  { ar: "تَعْبان", tr: "taʿbān", en: "tired", fusha: "مُتْعَب", topic: desc },
  { ar: "بَدْري", tr: "badri", en: "early", fusha: "مُبَكِّراً", topic: desc },
  { ar: "مِتْأَخِّر", tr: "mitʾakhkhir", en: "late", fusha: "مُتَأَخِّر", topic: desc },

  // Time
  { ar: "الحين", tr: "el-ḥīn", en: "now", fusha: "الآن", topic: time },
  { ar: "بِالعادَة", tr: "bil-ʿāda", en: "usually", fusha: "عادَةً", topic: time },
  { ar: "لَمّا", tr: "lamma", en: "when (not a question)", fusha: "عِنْدَما", topic: time },
  { ar: "الصُّبْح", tr: "eṣ-ṣubḥ", en: "(in) the morning", topic: time },
  { ar: "بَعْدين", tr: "baʿdēn", en: "then / later", fusha: "بَعْدَ ذلِكَ", topic: time },
  { ar: "يوم الإثْنَين", tr: "yōm el-ithnēn", en: "on Monday (يوم + day = on …day)", topic: time, kind: "phrase" },

  // Little words
  { ar: "و", tr: "w / wa", en: "and", topic: link },
  { ar: "لَكِن", tr: "lākin", en: "but", fusha: "لَكِنَّ", topic: link },
  { ar: "بَس", tr: "bas", en: "but / only", topic: link },
  { ar: "هذا / هذي", tr: "hādha / hādhi", en: "this (m. / f.)", fusha: "هذا / هذِهِ", topic: link },
  { ar: "هِناك", tr: "hnāk", en: "there", fusha: "هُناكَ", topic: link },
  { ar: "أَو", tr: "aw", en: "or", topic: link },
  { ar: "وَلّا", tr: "walla", en: "or (in a question)", fusha: "أَمْ", topic: link },
  { ar: "ما", tr: "mā", en: "not (before a verb)", topic: link },
  { ar: "مَعاهُم", tr: "maʿāhum", en: "with them", fusha: "مَعَهُم", topic: link },
  { ar: "سَوا", tr: "sawa", en: "together", fusha: "مَعاً", topic: link },
  { ar: "لِحالي", tr: "li-ḥāli", en: "alone / by myself", fusha: "وَحْدي", topic: link },
  { ar: "لِوَحْدي", tr: "li-waḥdi", en: "alone / by myself", fusha: "وَحْدي", topic: link },
  { ar: "هَذا", tr: "hādha", en: "this (m.)", topic: link },
  { ar: "هَذي", tr: "hādhi", en: "this (f.)", fusha: "هَذِهِ", topic: link },
  { ar: "لِمين", tr: "li-mīn", en: "to whom / for who", fusha: "لِمَن", topic: link },
  { ar: "لَنا", tr: "lana", en: "for us", topic: link },
  { ar: "لَك / لِك", tr: "lak / lik", en: "for you (m. / f.)", topic: link },
  { ar: "شْوَيَّة / شْوَي", tr: "shwayya / shway", en: "some / a little", fusha: "بَعْض / قَليل", topic: link },
  { ar: "بَعْض", tr: "baʿḍ", en: "some (more formal)", topic: link },
  { ar: "عَشان", tr: "ʿashān", en: "so that / to; because", fusha: "لِكَي / لِأَنَّ", topic: link },
  { ar: "إِنّ", tr: "inn", en: "that (إنك = that you)", fusha: "أَنَّ", topic: link },
  { ar: "بَرّا", tr: "barra", en: "out / outside", fusha: "خارِج", topic: link },
  { ar: "عَن", tr: "ʿan", en: "about", topic: link },
  { ar: "قال لي / قالّي", tr: "qālli", en: "he told me", topic: link, kind: "phrase" },
  { ar: "ـه", tr: "-uh", en: "his / him / it (ending)", topic: link, kind: "word" },
  { ar: "ـها", tr: "-ha", en: "her / it (ending)", topic: link, kind: "word" },

  // Verb helpers
  { ar: "قاعِد", tr: "qāʿid", en: "…-ing, right now (male / everyone)", topic: verb },
  { ar: "قاعْدَة", tr: "qāʿda", en: "…-ing, right now (female)", topic: verb },
  { ar: "قاعْدين", tr: "qāʿdīn", en: "…-ing, right now (plural)", topic: verb },
  { ar: "راح", tr: "raḥ", en: "will (future marker, before a present verb)", topic: verb },
  { ar: "رايِح", tr: "rāyiḥ", en: "going / on the way (m.)", topic: verb },
  { ar: "رايْحَة", tr: "rāyḥa", en: "going / on the way (f.)", topic: verb },
  { ar: "رايْحين", tr: "rāyḥīn", en: "going / on the way (plural)", topic: verb },
  { ar: "أَبْغى", tr: "abgha", en: "I want (+ a present verb = I want to …)", fusha: "أُريد", topic: verb },
  { ar: "تِبْغى / تِبْغين", tr: "tibgha / tibghīn", en: "you want (m. / f.)", fusha: "تُريد / تُريدين", topic: verb },
];
