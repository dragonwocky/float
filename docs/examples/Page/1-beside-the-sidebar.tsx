import House from "@lucide/solid/icons/house";
import Page from "sparks/Page";
import Route from "sparks/Route";
import Shell from "sparks/Shell";
import Sidebar, { Item } from "sparks/Sidebar";
import Title from "sparks/Title";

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
