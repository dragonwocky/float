import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Dot,
  Empty,
  Icon,
  List,
  ListEmpty,
  ListRow,
  Menu,
  MenuItems,
  MenuTrigger,
  Pagination,
  Search,
  Segmented,
  Separator,
  Stack,
  Text,
} from "@dragonwocky/float";
import { match } from "@dragonwocky/psyche";
import { MagnifierXIcon } from "@solar-icons/solid-v2/bold/magnifier-x";
import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { createSignal, For } from "solid-js";

import ada from "../../ada-lovelace.jpg";

const members = [
    { name: "Ada Lovelace", picture: ada, role: "Owner", online: true },
    { name: "Grace Hopper", role: "Admin", online: true },
    { name: "Alan Turing", role: "Member", online: false },
    { name: "Katherine Johnson", role: "Member", online: true },
    { name: "Edsger Dijkstra", role: "Member", online: false },
    { name: "Barbara Liskov", role: "Admin", online: false },
    { name: "Donald Knuth", role: "Member", online: false },
  ],
  perPage = 4;

// people to act on, so a List rather than a Table: a row each, read rather than linked, so its
// Menu isn't inside a link. found with a Search and narrowed with a Segmented, a page at a time
export default function AFilteredPagedList() {
  const [query, setQuery] = createSignal(""),
    [shown, setShown] = createSignal("all"),
    [page, setPage] = createSignal(1),
    found = () =>
      members.filter(
        (member) =>
          (shown() === "all" || member.online)
          && (!query() || match(query(), member.name).score > 0),
      ),
    pages = () => Math.max(1, Math.ceil(found().length / perPage)),
    // back to the first page as what's found changes
    narrow = (set: () => void) => {
      set();
      setPage(1);
    };
  return (
    <Stack gap="group" class="max-w-xl">
      <Stack orientation="horizontal" justify="between">
        <Stack orientation="horizontal" gap="related">
          <AvatarGroup label={`${members.length} members`} max={4}>
            <For each={members}>
              {(member) => <Avatar name={member.name} picture={member.picture} />}
            </For>
          </AvatarGroup>
          <Text tone="muted">{members.filter((m) => m.online).length} online</Text>
        </Stack>
        <Button variant="accent">Invite</Button>
      </Stack>
      <Stack orientation="horizontal" wrap={false}>
        <Search
          label="Search members"
          placeholder="Search members"
          value={query()}
          setValue={(to) => narrow(() => setQuery(to))}
          class="grow"
        />
        <Segmented
          label="Show"
          hideLabel
          value={shown()}
          setValue={(to) => narrow(() => setShown(to))}
          options={[
            { value: "all", label: "All" },
            { value: "online", label: "Online" },
          ]}
        />
      </Stack>
      <List>
        <For
          each={found().slice((page() - 1) * perPage, page() * perPage)}
          fallback={
            <ListEmpty>
              <Empty
                icon={<MagnifierXIcon />}
                title="No one matches"
                description="Try another name, or show everyone."
                actions={
                  <Button
                    variant="secondary"
                    onClick={() => narrow(() => (setQuery(""), setShown("all")))}
                  >
                    Clear filters
                  </Button>
                }
              />
            </ListEmpty>
          }
        >
          {(member) => (
            <ListRow
              icon={<Avatar name={member.name} picture={member.picture} />}
              meta={
                <Stack orientation="horizontal" gap="related" wrap={false}>
                  {member.role !== "Member" && <Badge>{member.role}</Badge>}
                  <Dot
                    tone={member.online ? "success" : "neutral"}
                    label={member.online ? "Online" : "Away"}
                  />
                  <Menu>
                    <MenuTrigger label={`Actions for ${member.name}`} size="small">
                      <Icon>
                        <MenuDotsIcon />
                      </Icon>
                    </MenuTrigger>
                    <MenuItems>
                      <Button onClick={() => {}}>Make admin</Button>
                      <Button onClick={() => {}}>Send a message</Button>
                      <Separator />
                      <Button
                        variant="danger"
                        disabled={member.role === "Owner"}
                        onClick={() => {}}
                      >
                        Remove from team
                      </Button>
                    </MenuItems>
                  </Menu>
                </Stack>
              }
            >
              {member.name}
            </ListRow>
          )}
        </For>
      </List>
      <Pagination label="Member pages" page={page()} pages={pages()} setPage={setPage} />
    </Stack>
  );
}
