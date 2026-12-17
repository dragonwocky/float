import {
  Badge,
  Button,
  Icon,
  List,
  ListRow,
  Menu,
  MenuItems,
  MenuTrigger,
  Separator,
  Skeleton,
  Stack,
  Table,
  Tabs,
  Text,
  Title,
} from "@dragonwocky/float";
import Copy from "@lucide/solid/icons/copy";
import Ellipsis from "@lucide/solid/icons/ellipsis";
import Pencil from "@lucide/solid/icons/pencil";
import Trash from "@lucide/solid/icons/trash";

const services = [
    { name: "web", image: "nginx:1.27", status: "Running" },
    { name: "api", image: "node:24", status: "Running" },
    { name: "db", image: "postgres:17", status: "Stopped" },
  ],
  activity = ["Ada deployed web", "Grace changed api's environment", "Ada created the project"];

// a project's page: its actions in a menu by its title, and a tab for each view of it
export default function Views() {
  return (
    <Stack gap="group">
      <Title title="Website" parents={[{ label: "Projects", href: "#" }]}>
        <Menu>
          <MenuTrigger label="Project actions">
            <Icon>
              <Ellipsis />
            </Icon>
          </MenuTrigger>
          <MenuItems>
            <Button onClick={() => {}}>
              <Icon>
                <Pencil />
              </Icon>
              Rename
            </Button>
            <Button onClick={() => {}}>
              <Icon>
                <Copy />
              </Icon>
              Duplicate
            </Button>
            <Separator />
            <Button variant="danger" onClick={() => {}}>
              <Icon>
                <Trash />
              </Icon>
              Delete
            </Button>
          </MenuItems>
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
                  <ListRow>{event}</ListRow>
                ))}
              </List>
            ),
            // shown while the panel's first drawn, or loads
            skeleton: () => (
              <Skeleton>
                <List>
                  <ListRow>Loading activity</ListRow>
                  <ListRow>Loading</ListRow>
                </List>
              </Skeleton>
            ),
          },
          {
            id: "settings",
            label: "Settings",
            content: () => <Text tone="muted">Nothing to set yet.</Text>,
          },
        ]}
      />
    </Stack>
  );
}
