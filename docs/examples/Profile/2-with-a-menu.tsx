import { Button, Icon, Profile, Separator, toast } from "@dragonwocky/float";
import LogOut from "@lucide/solid/icons/log-out";
import UserPen from "@lucide/solid/icons/user-pen";

import ada from "../ada-lovelace.jpg";

export default function WithAMenu() {
  return (
    <Profile name="Ada Lovelace" email="ada@example.com" picture={ada} class="max-w-64">
      <Button href="#" target="_blank">
        <Icon>
          <UserPen />
        </Icon>
        Edit profile
      </Button>
      <Separator />
      <Button onClick={() => toast("Signed out.")}>
        <Icon>
          <LogOut />
        </Icon>
        Sign out
      </Button>
    </Profile>
  );
}
