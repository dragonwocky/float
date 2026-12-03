import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import Pencil from "@lucide/solid/icons/pencil";
import Trash from "@lucide/solid/icons/trash";
import Badge from "sparks/Badge";
import Icon from "sparks/Icon";
import List from "sparks/List";
import Menu from "sparks/Menu";
import Row from "sparks/Row";
import Skeleton from "sparks/Skeleton";
import Stack from "sparks/Stack";
import Table from "sparks/Table";
import Tabs from "sparks/Tabs";
import Text from "sparks/Text";
import Title from "sparks/Title";

const services = [
    { name: "web", image: "nginx:1.27", status: "Running" },
    { name: "api", image: "node:24", status: "Running" },
    { name: "db", image: "postgres:17", status: "Stopped" },
  ],
  activity = ["Ada deployed web", "Grace changed api's environment", "Ada created the project"];

export default function DetailPage() {
  return (
    <div>
      <Title title="Website" parents={[{ label: "Projects", href: "/projects" }]}>
        <Menu
          label="Project actions"
          items={[
            { label: "Rename", icon: () => <Pencil />, onSelect: () => {} },
            { label: "Duplicate", icon: () => <Copy />, onSelect: () => {} },
            "separator",
            { label: "Delete", icon: () => <Trash />, danger: true, onSelect: () => {} },
          ]}
        >
          <Icon>
            <Ellipsis />
          </Icon>
        </Menu>
      </Title>
      <Tabs
        label="Website"
        tabs={[
          {
            id: "services",
            label: "Services",
            content: () => (
              <Table
                caption="Services"
                hideCaption
                rows={services}
                columns={[
                  { label: "Service", header: true, cell: (service) => service.name },
                  { label: "Image", class: "font-mono", cell: (service) => service.image },
                  {
                    label: "Status",
                    cell: (service) => (
                      <Badge tone={service.status === "Running" ? "success" : "neutral"}>
                        {service.status}
                      </Badge>
                    ),
                  },
                ]}
              />
            ),
          },
          {
            id: "activity",
            label: "Activity",
            content: () => (
              <List>
                {activity.map((event) => (
                  <Row>{event}</Row>
                ))}
              </List>
            ),
            // shown while the panel's first drawn, or loads
            skeleton: () => (
              <Skeleton>
                <List>
                  <Row>Loading activity</Row>
                  <Row>Loading</Row>
                </List>
              </Skeleton>
            ),
          },
          {
            id: "settings",
            label: "Settings",
            content: () => (
              <Stack>
                <Text tone="muted">Settings for the project go here.</Text>
              </Stack>
            ),
          },
        ]}
      />
    </div>
  );
}
