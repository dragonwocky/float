import { List, ListEmpty } from "@dragonwocky/float";

export default function NoRows() {
  return (
    <List class="max-w-xl">
      <ListEmpty>No documents yet.</ListEmpty>
    </List>
  );
}
