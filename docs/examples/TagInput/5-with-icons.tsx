import { TagInput } from "@dragonwocky/float";
import { UserIcon } from "@solar-icons/solid-v2/bold/user";
import { UsersGroupRoundedIcon } from "@solar-icons/solid-v2/bold/users-group-rounded";
import { createSignal } from "solid-js";

export default function WithIcons() {
  const [access, setAccess] = createSignal(["everyone", "Ada Lovelace"]);
  return (
    <TagInput
      label="Who can edit"
      values={access()}
      setValues={setAccess}
      icon={() => <UserIcon />}
      suggestions={[
        { value: "everyone", label: "Everyone here", icon: () => <UsersGroupRoundedIcon /> },
        "Ada Lovelace",
        "Alan Turing",
        "Grace Hopper",
      ]}
      strict
      class="max-w-sm"
    />
  );
}
