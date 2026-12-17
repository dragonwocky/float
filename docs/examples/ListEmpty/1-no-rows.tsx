import { Button, Empty, List, ListEmpty } from "@dragonwocky/float";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";

export default function NoRows() {
  return (
    <List class="max-w-xl">
      <ListEmpty>
        <Empty
          icon={<FolderIcon />}
          title="No documents yet"
          description="Documents you make or upload show here."
          actions={<Button variant="secondary">Upload</Button>}
        />
      </ListEmpty>
    </List>
  );
}
