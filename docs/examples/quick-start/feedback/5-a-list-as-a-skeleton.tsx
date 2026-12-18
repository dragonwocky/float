import { Badge, List, ListRow, Skeleton } from "@dragonwocky/float";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";
import { For } from "solid-js";

export default function AListAsASkeleton() {
  return (
    <Skeleton>
      <List>
        <For each={["Quarterly reports", "Invoices", "Design"]}>
          {(name) => (
            <ListRow href="#" icon={<FolderIcon />} meta={<Badge>Shared</Badge>}>
              {name}
            </ListRow>
          )}
        </For>
      </List>
    </Skeleton>
  );
}
