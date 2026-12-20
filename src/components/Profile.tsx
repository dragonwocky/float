import { useContext } from "solid-js";

import type { Class } from "../types";
import Avatar from "./Avatar";
import { InSidebar } from "./Sidebar";

// who's signed in, e.g. in the Sidebar's footer; static, so wrap it in a Button, or a Menu's
// trigger, to act on it
export default function Profile(props: {
  /** Their name. */
  name: string;
  /** Under it. */
  email?: string;
  /** Their picture's URL; their initial shows until it loads, or if it fails. */
  picture?: string;
  /** For position. */
  class?: Class;
}) {
  // in the Sidebar, collapsed to a rail, only its picture shows, its words still read out, and as
  // tall, so what's above it stays where it was
  const collapsed = () => !!useContext(InSidebar)?.();
  return (
    <span class={["flex min-w-0 items-start gap-3 text-left text-sm text-fl-muted", props.class]}>
      {/* small, so it lines up with a Sidebar link's icon */}
      <Avatar name={props.name} picture={props.picture} size="small" />
      {/* untrimmed, so the name centres on the avatar and each line keeps its height */}
      <span
        data-untrimmed
        class={[
          "flex min-w-0 flex-col gap-1",
          collapsed() && "w-0 -ml-3 overflow-hidden opacity-0",
        ]}
      >
        <span class="block truncate font-medium">
          <span data-bone="text">{props.name}</span>
        </span>
        <span class="block truncate text-xs font-normal">
          <span data-bone="text">{props.email}</span>
        </span>
      </span>
    </span>
  );
}
