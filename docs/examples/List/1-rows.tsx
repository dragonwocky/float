import FileText from "@lucide/solid/icons/file-text";
import Badge from "sparks/Badge";
import List, { Row } from "sparks/List";

export default function Rows() {
  return (
    <List class="max-w-xl">
      <Row
        href="/components/List"
        icon={<FileText />}
        meta={<Badge tone="success">Published</Badge>}
      >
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
