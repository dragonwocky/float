import { createSignal, For } from "solid-js";
import List, { Empty } from "sparks/List";
import Row from "sparks/Row";
import Search from "sparks/Search";
import Stack from "sparks/Stack";

const fruit = ["Apple", "Apricot", "Banana", "Cherry", "Grape"];

export default function Filter() {
  const [query, setQuery] = createSignal(""),
    shown = () => fruit.filter((name) => name.toLowerCase().includes(query().toLowerCase()));
  return (
    <Stack class="max-w-sm">
      <Search
        label="Search fruit"
        placeholder="Press / to search"
        value={query()}
        setValue={setQuery}
      />
      <List>
        <For each={shown()} fallback={<Empty>Nothing matches.</Empty>}>
          {(name) => <Row>{name}</Row>}
        </For>
      </List>
    </Stack>
  );
}
