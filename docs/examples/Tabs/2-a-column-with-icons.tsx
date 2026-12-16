import { Tabs, Text } from "@dragonwocky/float";
import Bell from "@lucide/solid/icons/bell";
import CreditCard from "@lucide/solid/icons/credit-card";
import KeyRound from "@lucide/solid/icons/key-round";
import User from "@lucide/solid/icons/user";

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
          icon: <User />,
          content: () => <Text>Your name, picture and email.</Text>,
        },
        {
          id: "security",
          label: "Security",
          icon: <KeyRound />,
          content: () => <Text>Passkeys and sessions.</Text>,
        },
        {
          id: "alerts",
          label: "Notifications",
          icon: <Bell />,
          content: () => <Text>What you're emailed about.</Text>,
        },
        {
          id: "billing",
          label: "Billing",
          icon: <CreditCard />,
          disabled: true,
          content: () => <Text>Plans and invoices.</Text>,
        },
      ]}
    />
  );
}
