import { Profile, toast } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function SignedIn() {
  return (
    <Profile
      name="Ada Lovelace"
      email="ada@example.com"
      picture={ada}
      // e.g. href="#", or open a Menu of account actions
      onClick={() => toast("Your account settings would open here.")}
      class="max-w-64"
    />
  );
}
