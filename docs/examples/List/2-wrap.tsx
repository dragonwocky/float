import { Badge, List, ListRow } from "@dragonwocky/float";

// a long name runs onto another line, and its status stays in view
export default function Wrap() {
  return (
    <List class="max-w-72">
      <ListRow wrap meta={<Badge tone="success">Checked in</Badge>}>
        Augusta Ada King-Noel, Countess of Lovelace
      </ListRow>
      <ListRow wrap meta={<Badge tone="warning">Late</Badge>}>
        Grace Hopper
      </ListRow>
    </List>
  );
}
