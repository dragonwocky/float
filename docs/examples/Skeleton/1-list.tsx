import { Badge, List, Row, Skeleton } from "@dragonwocky/sparks";
import Folder from "@lucide/solid/icons/folder";
import { For } from "solid-js";

export default function Loading() {
  return (
    <Skeleton>
      <List>
        <For each={["Quarterly reports", "Invoices", "Design"]}>
          {(name) => (
            <Row href="#" icon={<Folder />} meta={<Badge>Shared</Badge>}>
              {name}
            </Row>
          )}
        </For>
      </List>
    </Skeleton>
  );
}
