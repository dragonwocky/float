import { Tabs, Text } from "@dragonwocky/float";
import { BellIcon } from "@solar-icons/solid-v2/bold/bell";
import { CardIcon } from "@solar-icons/solid-v2/bold/card";
import { KeyIcon } from "@solar-icons/solid-v2/bold/key";
import { UserIcon } from "@solar-icons/solid-v2/bold/user";

// a settings page's sections, beside them; billing isn't set up, so it can't be chosen
export default function AColumnWithIcons() {
  return (
    <Tabs
      label="Settings"
      orientation="vertical"
      tabs={[
        {
          id: "account",
          label: "Profile",
          icon: <UserIcon />,
          content: () => <Text>Your name, picture and email.</Text>,
        },
        {
          id: "security",
          label: "Security",
          icon: <KeyIcon />,
          content: () => <Text>Passkeys and sessions.</Text>,
        },
        {
          id: "alerts",
          label: "Notifications",
          icon: <BellIcon />,
          content: () => <Text>What you're emailed about.</Text>,
        },
        {
          id: "billing",
          label: "Billing",
          icon: <CardIcon />,
          disabled: true,
          content: () => <Text>Plans and invoices.</Text>,
        },
      ]}
    />
  );
}
