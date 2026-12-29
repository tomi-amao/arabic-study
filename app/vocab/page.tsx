import { sentences } from "@/lib/content/sentences";
import { vocab, vocabTopics } from "@/lib/vocab";
import Vocab from "./Vocab";

export const metadata = { title: "Vocabulary" };

export default function Page() {
  return <Vocab entries={vocab} topics={vocabTopics} sentences={sentences.map(({ id, ar, tr, en }) => ({ id, ar, tr, en }))} />;
}
