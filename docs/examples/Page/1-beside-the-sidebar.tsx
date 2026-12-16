import { Page, Route, route, Shell, Sidebar, SidebarItem, Title } from "@dragonwocky/float";
import House from "@lucide/solid/icons/house";
import MapIcon from "@lucide/solid/icons/map";

export default function BesideTheSidebar() {
  return (
    <Shell>
      <Sidebar>
        <SidebarItem label="Home" href="#">
          <House />
        </SidebarItem>
        <SidebarItem label="Map" href="#">
          <MapIcon />
        </SidebarItem>
      </Sidebar>
      {/* the map fills the page to its edges */}
      <Page restore fill={route().pathname === "/map"}>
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
