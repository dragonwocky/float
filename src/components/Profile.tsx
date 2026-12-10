import { dynamic } from "@solidjs/web";
import { createUniqueId, Show, useContext } from "solid-js";

import { buttonProps, type ButtonProps, interestTrigger } from "../styles";
import Avatar from "./Avatar";
import { createMenu, type MenuItem } from "./Menu";
import { InSidebar } from "./Sidebar";
import Tooltip from "./Tooltip";

// who's signed in, e.g. in the Sidebar's footer; pressed, it goes to its href, calls its onClick,
// or opens a menu of its items
export default function Profile(
  props: ButtonProps<{ name: string; email?: string; picture?: string; items?: MenuItem[] }>,
) {
  const sidebar = useContext(InSidebar),
    // in the Sidebar, collapsed to a rail, only its picture shows, and its name is in a tooltip
    collapsed = () => !!sidebar?.(),
    tip = createUniqueId(),
    // whether it has a menu is fixed once it's made
    menu = props.items && createMenu(() => props.items ?? []),
    interactive = () => "href" in props || "onClick" in props || !!menu,
    // a button when it does nothing only while collapsed, as only buttons and links open a
    // tooltip; otherwise nothing to press is read out or tabbed to
    pressable = () => interactive() || collapsed(),
    Profile = dynamic(() => ("href" in props ? "a" : pressable() ? "button" : "div"));
  return (
    <>
      <Profile
        {...buttonProps(props)}
        {...menu?.trigger}
        type={"href" in props || !pressable() ? undefined : (buttonProps(props).type ?? "button")}
        // a button is named by who it is; text is read as it is
        aria-label={pressable() ? props.name : undefined}
        interestfor={collapsed() ? tip : undefined}
        class={[
          "group block text-left text-sm outline-none",
          // lined up with the Sidebar's links, and pressed from its edge as they are
          sidebar && "pl-4",
          interactive() && "cursor-pointer",
          interestTrigger,
          props.class,
        ]}
      >
        <div
          style={menu?.anchor}
          class={[
            "flex items-start gap-3 rounded-md px-3 py-2 text-fl-muted group-focus-visible:outline-2 outline-fl-accent",
            interactive() && "hover:bg-fl-hover hover:text-fl-fg",
            "group-aria-expanded:bg-fl-selected group-aria-expanded:text-fl-fg",
          ]}
        >
          {/* sized and spaced as a link's icon is, so it lines up with the Sidebar's */}
          <Avatar
            name={props.name}
            picture={props.picture}
            class="[&>span]:size-4 [&>span]:text-[0.625rem]"
          />
          <div class="min-w-0">
            <div class="truncate font-medium">
              <span data-bone="text">{props.name}</span>
            </div>
            <div class="truncate text-xs text-fl-muted">
              <span data-bone="text">{props.email}</span>
            </div>
          </div>
        </div>
      </Profile>
      {menu?.list}
      <Tooltip id={tip} side="right">
        {props.name}
        <Show when={props.email}>{(email) => <span class="text-fl-muted">{email()}</span>}</Show>
      </Tooltip>
    </>
  );
}
