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
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

const services = [
    { name: "web", image: "nginx:1.27", status: "Running" },
    { name: "api", image: "node:24", status: "Running" },
    { name: "db", image: "postgres:17", status: "Stopped" },
  ],
  activity = ["Ada deployed web", "Grace changed api's environment", "Ada created the project"];

// a project's page: its actions in a menu by its title, and a tab for each view of it
export default function TabsOfViews() {
  return (
    <Stack gap="group">
      <Title title="Website" parents={[{ label: "Projects", href: "#" }]}>
        <Menu>
          <MenuTrigger label="Project actions">
            <Icon>
              <MenuDotsIcon />
            </Icon>
          </MenuTrigger>
          <MenuItems>
            <Button onClick={() => {}}>
              <Icon>
                <PenIcon />
              </Icon>
              Rename
            </Button>
            <Button onClick={() => {}}>
              <Icon>
                <CopyIcon />
              </Icon>
              Duplicate
            </Button>
            <Separator />
            <Button variant="danger" onClick={() => {}}>
              <Icon>
                <TrashBinMinimalisticIcon />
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
