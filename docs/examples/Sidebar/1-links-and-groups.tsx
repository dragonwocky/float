import { Profile, mod, Sidebar, Group, Item, relative } from "@dragonwocky/float";
import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SearchIcon from "@lucide/solid/icons/search";
import { createSignal } from "solid-js";

export default function LinksAndGroups() {
  // opens the app's search, a Command, as in the Shell's example
  const [, setSearching] = createSignal(false);
  return (
    <Sidebar
      brand={<img src={relative("/logo.svg")} alt="Acme" class="size-4" />}
      footer={<Profile name="Ada Lovelace" email="ada@example.com" />}
    >
      <Item label="Search" shortcut={[mod, "K"]} onClick={() => setSearching(true)} bar>
        <SearchIcon />
      </Item>
      <Item label="Home" href="#">
        <House />
      </Item>
      <Item label="Inbox" href="#">
        <Inbox />
      </Item>
      <Group label="Projects">
        <Item label="Website" href="#" />
        <Item label="Mobile app" href="#" />
      </Group>
    </Sidebar>
  );
}
