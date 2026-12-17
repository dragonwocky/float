import { Page, Route, route, Shell, Sidebar, SidebarItem, Title } from "@dragonwocky/float";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { MapIcon } from "@solar-icons/solid-v2/bold/map";

export default function BesideTheSidebar() {
  return (
    <Shell>
      <Sidebar>
        <SidebarItem label="Home" href="#">
          <HomeIcon />
        </SidebarItem>
        <SidebarItem label="Map" href="#">
          <MapIcon />
        </SidebarItem>
      </Sidebar>
      {/* the map fills the page to its edges */}
      <Page fill={route().pathname === "/map"}>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
        <Route pattern={{ pathname: "/map" }}>
          <div class="grow bg-fl-surface" />
        </Route>
      </Page>
    </Shell>
  );
}
