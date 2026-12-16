import { List, ListEmpty, ListRow, Search, Stack, Text } from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { createSignal, For } from "solid-js";

const fruit = ["Apple", "Apricot", "Banana", "Cherry", "Grape"];

export default function FilteringAList() {
  const [query, setQuery] = createSignal(""),
    // psyche's fuzzy match, best first: "aprct" still finds Apricot
    shown = () =>
      query()
        ? rank(fruit.map((name) => ({ name, score: match(query(), name).score }))).map(
            ({ name }) => name,
          )
        : fruit;
  return (
    <Stack class="max-w-sm">
      <Search
        label="Search fruit"
        placeholder="Press / to search"
        value={query()}
        setValue={setQuery}
      />
      <List>
        <For
          each={shown()}
          fallback={
            <ListEmpty>
              <Text size="small" tone="muted">
                Nothing matches.
              </Text>
            </ListEmpty>
          }
        >
          {(name) => <ListRow>{name}</ListRow>}
        </For>
      </List>
    </Stack>
  );
}
