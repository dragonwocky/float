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
import { LogoutIcon } from "@solar-icons/solid-v2/bold/logout";
import { UserPenIcon } from "@solar-icons/solid-v2/bold/user-pen";

import ada from "../../ada-lovelace.jpg";

export default function WithAMenu() {
  return (
    <Menu>
      <MenuTrigger class="w-64">
        <Profile name="Ada Lovelace" email="ada@example.com" picture={ada} />
      </MenuTrigger>
      <MenuItems>
        <Button href="#" target="_blank">
          <Icon>
            <UserPenIcon />
          </Icon>
          Edit profile
        </Button>
        <Separator />
        <Button onClick={() => toast("Signed out.")}>
          <Icon>
            <LogoutIcon />
          </Icon>
          Sign out
        </Button>
      </MenuItems>
    </Menu>
  );
}
