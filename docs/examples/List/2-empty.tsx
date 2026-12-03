import List, { Empty } from "sparks/List";

export default function NoRows() {
  return (
    <List class="max-w-xl">
      <Empty>No documents yet.</Empty>
    </List>
  );
}
