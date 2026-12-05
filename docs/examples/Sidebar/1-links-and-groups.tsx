import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SearchIcon from "@lucide/solid/icons/search";
import { setCommands } from "sparks/Commands";
import Profile from "sparks/Profile";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { Section, Item } from "sparks/Sidebar";

export default function LinksAndGroups() {
  return (
    <Sidebar footer={<Profile name="Ada Lovelace" email="ada@example.com" />}>
      <Item label="Search" shortcut={shortcuts.commands} onClick={() => setCommands(true)} bar>
        <SearchIcon />
      </Item>
      <Item label="Home" href="/">
        <House />
      </Item>
      <Item label="Inbox" href="/inbox">
        <Inbox />
      </Item>
      <Section label="Projects">
        <Item label="Website" href="/projects/website" />
        <Item label="Mobile app" href="/projects/mobile-app" />
      </Section>
    </Sidebar>
  );
}
