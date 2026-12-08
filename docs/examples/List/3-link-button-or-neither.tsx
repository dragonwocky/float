import { Badge, List, Row } from "@dragonwocky/sparks";
import Bell from "@lucide/solid/icons/bell";
import Settings from "@lucide/solid/icons/settings";
import User from "@lucide/solid/icons/user";

export default function LinkButtonOrNeither() {
  return (
    <List class="max-w-xl">
      <Row href="#" icon={<User />} meta="ada@example.com">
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
