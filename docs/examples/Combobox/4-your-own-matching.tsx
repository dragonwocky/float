import { match } from "psyche";
import { createSignal } from "solid-js";
import { Combobox } from "sparks";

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
