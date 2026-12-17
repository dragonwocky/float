import { Badge, List, ListRow } from "@dragonwocky/float";
import Bell from "@lucide/solid/icons/bell";
import Settings from "@lucide/solid/icons/settings";
import User from "@lucide/solid/icons/user";

// a link, a button, or neither, for a row only to read
export default function Rows() {
  return (
    <List class="max-w-xl">
      <ListRow href="#" icon={<User />} meta="ada@example.com">
        Account
      </ListRow>
      <ListRow onClick={() => {}} icon={<Bell />} meta={<Badge>3 new</Badge>}>
        Notifications
      </ListRow>
      <ListRow icon={<Settings />} meta="Managed by your organisation">
        Workspace settings
      </ListRow>
    </List>
  );
}
