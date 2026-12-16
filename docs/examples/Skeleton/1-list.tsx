import { Badge, List, ListRow, Skeleton } from "@dragonwocky/float";
import Folder from "@lucide/solid/icons/folder";
import { For } from "solid-js";

export default function Loading() {
  return (
    <Skeleton>
      <List>
        <For each={["Quarterly reports", "Invoices", "Design"]}>
          {(name) => (
            <ListRow href="#" icon={<Folder />} meta={<Badge>Shared</Badge>}>
              {name}
            </ListRow>
          )}
        </For>
      </List>
    </Skeleton>
  );
}
