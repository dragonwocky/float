import House from "@lucide/solid/icons/house";
import Page from "sparks/Page";
import Route from "sparks/Route";
import Shell from "sparks/Shell";
import Sidebar, { SidebarLink } from "sparks/Sidebar";
import Title from "sparks/Title";

export default function BesideTheSidebar() {
  return (
    <Shell>
      <Sidebar>
        <SidebarLink label="Home" href="/">
          <House />
        </SidebarLink>
      </Sidebar>
      <Page restore class="px-4 py-6 sm:px-10 sm:py-8">
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
      </Page>
    </Shell>
  );
}
