import Profile from "sparks/Profile";
import { toast } from "sparks/Toast";

export default function SignedIn() {
  return (
    <Profile
      name="Ada Lovelace"
      email="ada@example.com"
      // e.g. href="/settings", or open a Menu of account actions
      onClick={() => toast("Your account settings would open here.")}
      class="max-w-64"
    />
  );
}
