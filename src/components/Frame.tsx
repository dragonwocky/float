import type { ParentProps } from "solid-js";

import { asChild, Tabbed, type TabbedProps, type TabProps } from "../frame";
import type { Class } from "../types";
import InFrame from "./InFrame";

// files to read, on a tab each: its children are Codes and Views. an Editor is one that's a
// field, for what's edited
export default function Frame(
  props: ParentProps<Pick<TabbedProps, "tab" | "setTab" | "actions"> & { class?: Class }>,
) {
  return <Tabbed {...props} />;
}

// a tab of a Frame's, or an Editor's, with anything in it, e.g. a Markdown of what's on another
function View(props: ParentProps<TabProps>) {
  return asChild({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    view: () => <InFrame value="content">{props.children}</InFrame>,
  });
}

export { View };
