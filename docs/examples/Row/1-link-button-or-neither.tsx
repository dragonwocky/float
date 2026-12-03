import Bell from "@lucide/solid/icons/bell";
import Settings from "@lucide/solid/icons/settings";
import User from "@lucide/solid/icons/user";
import Badge from "sparks/Badge";
import List from "sparks/List";
import Row from "sparks/Row";

export default function LinkButtonOrNeither() {
  return (
    <List class="max-w-xl">
      <Row href="/components/Row" icon={<User />} meta="ada@example.com">
        Account
      </Row>
      <Row onClick={() => {}} icon={<Bell />} meta={<Badge>3 new</Badge>}>
        Notifications
      </Row>
      <Row icon={<Settings />} meta="Managed by your organisation">
        Workspace settings
      </Row>
    </List>
  );
}
