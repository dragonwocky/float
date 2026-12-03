import Folder from "@lucide/solid/icons/folder";
import { For } from "solid-js";
import Badge from "sparks/Badge";
import List from "sparks/List";
import Row from "sparks/Row";
import Skeleton from "sparks/Skeleton";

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
