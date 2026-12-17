import {
  Button,
  Icon,
  Menu,
  MenuItems,
  MenuTrigger,
  Profile,
  Separator,
  toast,
} from "@dragonwocky/float";
import LogOut from "@lucide/solid/icons/log-out";
import UserPen from "@lucide/solid/icons/user-pen";

import ada from "../ada-lovelace.jpg";

export default function WithAMenu() {
  return (
    <Menu>
      <MenuTrigger class="w-64">
        <Profile name="Ada Lovelace" email="ada@example.com" picture={ada} />
      </MenuTrigger>
      <MenuItems>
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
      </MenuItems>
    </Menu>
  );
}
