import { Profile } from "@dragonwocky/float";

import ada from "../ada-lovelace.jpg";

export default function SignedIn() {
  return <Profile name="Ada Lovelace" email="ada@example.com" picture={ada} />;
}
