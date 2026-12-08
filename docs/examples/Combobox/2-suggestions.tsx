import { Combobox, Stack } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

const people = [
  "Ada Lovelace",
  "Alan Turing",
  "Grace Hopper",
  "Katherine Johnson",
  "Linus Torvalds",
];

export default function Suggestions() {
  const [topics, setTopics] = createSignal(["css"]),
    [reviewers, setReviewers] = createSignal<string[]>([]),
    [owner, setOwner] = createSignal(["Grace Hopper"]);
  return (
    <Stack gap="group" class="max-w-sm">
      <Combobox
        label="Topics"
        values={topics()}
        setValues={setTopics}
        suggestions={["accessibility", "css", "html", "javascript", "performance"]}
        hint="Pick one, or type your own."
      />
      <Combobox
        label="Reviewers"
        values={reviewers()}
        setValues={setReviewers}
        suggestions={people}
        strict
        placeholder="Add a reviewer"
      />
      <Combobox
        label="Owner"
        values={owner()}
        setValues={setOwner}
        suggestions={people}
        strict
        single
      />
    </Stack>
  );
}
