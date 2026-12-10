import { Profile, toast } from "@dragonwocky/float";
import LogOut from "@lucide/solid/icons/log-out";
import UserPen from "@lucide/solid/icons/user-pen";

import ada from "../ada-lovelace.jpg";

export default function WithAMenu() {
  return (
    <Profile
      name="Ada Lovelace"
      email="ada@example.com"
      picture={ada}
      items={[
        { label: "Edit profile", icon: () => <UserPen />, href: "#", target: "_blank" },
        "separator",
        { label: "Sign out", icon: () => <LogOut />, onSelect: () => toast("Signed out.") },
      ]}
      class="max-w-64"
    />
  );
}
