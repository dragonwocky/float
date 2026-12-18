import { Button, Empty, List, ListEmpty, ListRow, Search, Stack } from "@dragonwocky/float";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";
import { MagnifierXIcon } from "@solar-icons/solid-v2/bold/magnifier-x";
import { createSignal, For } from "solid-js";

const folders = ["Quarterly reports", "Invoices", "Contracts"];

// a search that starts with nothing found, so what's shown then is seen
export default function AnEmptyList() {
  const [query, setQuery] = createSignal("receipts"),
    found = () => folders.filter((name) => name.toLowerCase().includes(query().toLowerCase()));
  return (
    <Stack gap="group" class="max-w-xl">
      <Search label="Search folders" value={query()} setValue={setQuery} />
      <List>
        <For
          each={found()}
          fallback={
            <ListEmpty>
              <Empty
                icon={<MagnifierXIcon />}
                title="No folders match"
                description="Try another name, or clear the search."
                actions={
                  <Button variant="secondary" onClick={() => setQuery("")}>
                    Clear search
                  </Button>
                }
              />
            </ListEmpty>
          }
        >
          {(name) => (
            <ListRow href="#" icon={<FolderIcon />}>
              {name}
            </ListRow>
          )}
        </For>
      </List>
    </Stack>
  );
}
