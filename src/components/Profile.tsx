import { useContext } from "solid-js";

import type { Class } from "../types";
import Avatar from "./Avatar";
import { InSidebar } from "./Sidebar";

// who's signed in, e.g. in the Sidebar's footer; static, so wrap it in a Button, or a Menu's
// trigger, to act on it
export default function Profile(props: {
  name: string;
  email?: string;
  picture?: string;
  class?: Class;
}) {
  // in the Sidebar, collapsed to a rail, only its picture shows, its words still read out
  const collapsed = () => !!useContext(InSidebar)?.();
  return (
    <span class={["flex min-w-0 items-start gap-3 text-left text-sm/5", props.class]}>
      {/* sized as a link's icon is, so it lines up with the Sidebar's, on the name's line */}
      <Avatar
        name={props.name}
        picture={props.picture}
        class="[&>span]:size-4 [&>span]:text-[0.625rem]"
      />
      <span class={["flex min-w-0 flex-col gap-1", collapsed() && "sr-only"]}>
        <span class="block truncate font-medium text-fl-fg">
          <span data-bone="text">{props.name}</span>
        </span>
        <span class="block truncate text-xs font-normal text-fl-muted">
          <span data-bone="text">{props.email}</span>
        </span>
      </span>
    </span>
  );
}
