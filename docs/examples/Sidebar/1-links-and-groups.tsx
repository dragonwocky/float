import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SearchIcon from "@lucide/solid/icons/search";
import { setCommandMenu } from "sparks/CommandMenu";
import Profile from "sparks/Profile";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { SidebarGroup, SidebarLink } from "sparks/Sidebar";

export default function LinksAndGroups() {
  return (
    <Sidebar footer={<Profile name="Ada Lovelace" email="ada@example.com" />}>
      <SidebarLink
        label="Search"
        shortcut={shortcuts.commandMenu}
        onClick={() => setCommandMenu(true)}
        bar
      >
        <SearchIcon />
      </SidebarLink>
      <SidebarLink label="Home" href="/">
        <House />
      </SidebarLink>
      <SidebarLink label="Inbox" href="/inbox">
        <Inbox />
      </SidebarLink>
      <SidebarGroup label="Projects">
        <SidebarLink label="Website" href="/projects/website" />
        <SidebarLink label="Mobile app" href="/projects/mobile-app" />
      </SidebarGroup>
    </Sidebar>
  );
}
