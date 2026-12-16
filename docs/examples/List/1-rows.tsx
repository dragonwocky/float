import { Badge, List, ListRow } from "@dragonwocky/float";
import FileText from "@lucide/solid/icons/file-text";

export default function Rows() {
  return (
    <List class="max-w-xl">
      <ListRow href="#" icon={<FileText />} meta={<Badge tone="success">Published</Badge>}>
        Quarterly report
      </ListRow>
      <ListRow onClick={() => {}} icon={<FileText />} meta="Edited 2 days ago">
        Hiring plan
      </ListRow>
      <ListRow icon={<FileText />} meta="Read only">
        Brand guidelines
      </ListRow>
    </List>
  );
}
