import { setPalette, Profile, mod, Sidebar, Group, Item } from "@dragonwocky/sparks";
import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SearchIcon from "@lucide/solid/icons/search";

export default function LinksAndGroups() {
  return (
    <Sidebar
      brand={<img src="/logo.svg" alt="Acme" class="size-4" />}
      footer={<Profile name="Ada Lovelace" email="ada@example.com" />}
    >
      <Item label="Search" shortcut={[mod, "K"]} onClick={() => setPalette(true)} bar>
        <SearchIcon />
      </Item>
      <Item label="Home" href="/">
        <House />
      </Item>
      <Item label="Inbox" href="/inbox">
        <Inbox />
      </Item>
      <Group label="Projects">
        <Item label="Website" href="/projects/website" />
        <Item label="Mobile app" href="/projects/mobile-app" />
      </Group>
    </Sidebar>
  );
}
