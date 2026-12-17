import { mod, Profile, relative, Sidebar, SidebarGroup, SidebarItem } from "@dragonwocky/float";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { InboxIcon } from "@solar-icons/solid-v2/bold/inbox";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { createSignal } from "solid-js";

export default function LinksAndGroups() {
  // opens the app's search, a Command, as in the Shell's example
  const [, setSearching] = createSignal(false);
  return (
    <Sidebar
      brand={<img src={relative("/logo.svg")} alt="Acme" class="size-4" />}
      footer={<Profile name="Ada Lovelace" email="ada@example.com" />}
    >
      <SidebarItem label="Search" shortcut={[mod, "K"]} onClick={() => setSearching(true)} bar>
        <MagnifierIcon />
      </SidebarItem>
      <SidebarItem label="Home" href="#">
        <HomeIcon />
      </SidebarItem>
      <SidebarItem label="Inbox" href="#">
        <InboxIcon />
      </SidebarItem>
      <SidebarGroup label="Projects">
        <SidebarItem label="Website" href="#" />
        <SidebarItem label="Mobile app" href="#" />
      </SidebarGroup>
    </Sidebar>
  );
}
