import { match } from "@dragonwocky/psyche";
import { Combobox } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

// psyche's fuzzy match: "grcehop" still finds Grace Hopper
const fuzzy = (query: string, suggestion: string) => match(query, suggestion).score > 0;

export default function YourOwnMatching() {
  const [people, setPeople] = createSignal<string[]>([]);
  return (
    <Combobox
      label="People"
      values={people()}
      setValues={setPeople}
      suggestions={["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson"]}
      match={fuzzy}
      strict
      class="max-w-sm"
    />
  );
}
