import { Page, Route, route, Shell, Sidebar, Item, Title } from "@dragonwocky/float";
import House from "@lucide/solid/icons/house";
import MapIcon from "@lucide/solid/icons/map";

export default function BesideTheSidebar() {
  return (
    <Shell>
      <Sidebar>
        <Item label="Home" href="/">
          <House />
        </Item>
        <Item label="Map" href="/map">
          <MapIcon />
        </Item>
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
