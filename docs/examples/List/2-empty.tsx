import { List, Empty } from "@dragonwocky/sparks";

export default function NoRows() {
  return (
    <List class="max-w-xl">
      <Empty>No documents yet.</Empty>
    </List>
  );
}
