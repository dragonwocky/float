import List from "sparks/List";
import Row from "sparks/Row";
import Tabs from "sparks/Tabs";
import Text from "sparks/Text";

export default function Views() {
  return (
    <Tabs
      label="Project"
      tabs={[
        {
          id: "overview",
          label: "Overview",
          content: () => <Text>Three services, all running.</Text>,
        },
        {
          id: "members",
          label: "Members",
          content: () => (
            <List>
              <Row>Ada Lovelace</Row>
              <Row>Grace Hopper</Row>
            </List>
          ),
        },
        {
          id: "settings",
          label: "Settings",
          content: () => <Text tone="muted">Nothing to set yet.</Text>,
        },
      ]}
    />
  );
}
