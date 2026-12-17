import { Button, Empty, List, ListEmpty } from "@dragonwocky/float";
import Folder from "@lucide/solid/icons/folder";

export default function NoRows() {
  return (
    <List class="max-w-xl">
      <ListEmpty>
        <Empty
          icon={<Folder />}
          title="No documents yet"
          description="Documents you make or upload show here."
          actions={<Button variant="secondary">Upload</Button>}
        />
      </ListEmpty>
    </List>
  );
}
