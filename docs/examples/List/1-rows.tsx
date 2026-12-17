import { Badge, List, ListRow } from "@dragonwocky/float";
import { BellIcon } from "@solar-icons/solid-v2/bold/bell";
import { SettingsIcon } from "@solar-icons/solid-v2/bold/settings";
import { UserIcon } from "@solar-icons/solid-v2/bold/user";

// a link, a button, or neither, for a row only to read
export default function Rows() {
  return (
    <List class="max-w-xl">
      <ListRow href="#" icon={<UserIcon />} meta="ada@example.com">
        Account
      </ListRow>
      <ListRow onClick={() => {}} icon={<BellIcon />} meta={<Badge>3 new</Badge>}>
        Notifications
      </ListRow>
      <ListRow icon={<SettingsIcon />} meta="Managed by your organisation">
        Workspace settings
      </ListRow>
    </List>
  );
}
