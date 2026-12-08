import { Page, Route, Shell, Sidebar, Item, Title } from "@dragonwocky/sparks";
import House from "@lucide/solid/icons/house";

export default function BesideTheSidebar() {
  return (
    <Shell>
      <Sidebar>
        <Item label="Home" href="/">
          <House />
        </Item>
      </Sidebar>
      <Page restore>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
      </Page>
    </Shell>
  );
}
