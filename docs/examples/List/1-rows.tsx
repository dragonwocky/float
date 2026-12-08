import { Badge, List, Row } from "@dragonwocky/sparks";
import FileText from "@lucide/solid/icons/file-text";

export default function Rows() {
  return (
    <List class="max-w-xl">
      <Row href="#" icon={<FileText />} meta={<Badge tone="success">Published</Badge>}>
        Quarterly report
      </Row>
      <Row onClick={() => {}} icon={<FileText />} meta="Edited 2 days ago">
        Hiring plan
      </Row>
      <Row icon={<FileText />} meta="Read only">
        Brand guidelines
      </Row>
    </List>
  );
}
