import { Badge, List, ListRow } from "@dragonwocky/float";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";

export default function AList() {
  return (
    <List class="max-w-xl">
      <ListRow href="#" icon={<FolderIcon />} meta={<Badge>Shared</Badge>}>
        Quarterly reports
      </ListRow>
      <ListRow href="#" icon={<FolderIcon />}>
        Invoices
      </ListRow>
    </List>
  );
}
