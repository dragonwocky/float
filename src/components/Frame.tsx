import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { asChild, Tabbed, type TabbedProps, type TabProps } from "../frame";
import type { Class } from "../types";
import InFrame from "./InFrame";

// files to read, on a tab each: its children are Codes and Views. an Editor is one that's a
// field, for what's edited
export default function Frame(
  props: ParentProps<
    Pick<TabbedProps, "tab" | "setTab" | "actions"> & {
      /** Codes and Views. With more than one, each has a tab, in their order. */
      children?: JSX.Element;
      /** For size and position. */
      class?: Class;
    }
  >,
) {
  return <Tabbed {...props} />;
}

// a tab of a Frame's, or an Editor's, with anything in it, e.g. a Markdown of what's on another
function View(
  props: TabProps & {
    /**
     * What's shown, drawn when its tab is. A Code, Table, List, TableEditor or ListEditor in it is
     * drawn without a frame of its own.
     */
    children?: JSX.Element;
  },
) {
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
