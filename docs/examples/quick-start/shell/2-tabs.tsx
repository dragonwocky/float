import { Tabs, Text } from "@dragonwocky/float";

export default function TabsOfText() {
  return (
    <Tabs
      label="Project"
      tabs={[
        { id: "overview", label: "Overview", content: () => <Text>Deployed 2 hours ago.</Text> },
        { id: "settings", label: "Settings", content: () => <Text>Settings go here.</Text> },
      ]}
    />
  );
}
