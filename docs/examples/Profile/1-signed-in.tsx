import { Profile, toast } from "@dragonwocky/sparks";

export default function SignedIn() {
  return (
    <Profile
      name="Ada Lovelace"
      email="ada@example.com"
      picture="/ada-lovelace.jpg"
      // e.g. href="/settings", or open a Menu of account actions
      onClick={() => toast("Your account settings would open here.")}
      class="max-w-64"
    />
  );
}
