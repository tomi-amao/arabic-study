import { sentences } from "@/lib/content/sentences";
import Sentences from "./Sentences";

export const metadata = { title: "Sentences" };

export default function Page() {
  return <Sentences lessonSentences={sentences} />;
}
