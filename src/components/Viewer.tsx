import type { ParentProps } from "solid-js";

import { asChild, Tabbed, type TabbedProps, type TabProps } from "../frame";
import type { Class } from "../types";
import InViewer from "./InViewer";

// files to read, on a tab each: its children are Codes and ViewerTabs. an Editor is one that's a
// field, for what's edited
export default function Viewer(props: ParentProps<TabbedProps & { class?: Class }>) {
  return <Tabbed {...props} />;
}

// a tab of a Viewer's, or an Editor's, with anything in it, e.g. a Comark of what's on another
function ViewerTab(props: ParentProps<TabProps>) {
  return asChild({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    view: () => <InViewer value="content">{props.children}</InViewer>,
  });
}

export { ViewerTab };
