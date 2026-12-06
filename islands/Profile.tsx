import { dynamic } from "@solidjs/web";
import { createUniqueId, Show, useContext } from "solid-js";

import { buttonProps, type ButtonProps, interestTrigger } from "../styles";
import Avatar from "./Avatar";
import { InSidebar } from "./Sidebar";
import Tooltip from "./Tooltip";

// who's signed in, e.g. in the Sidebar's footer; pressed, it goes to its href or calls its onClick
export default function Profile(
  props: ButtonProps<{ name: string; email?: string; picture?: string }>,
) {
  const sidebar = useContext(InSidebar),
    // in the Sidebar, collapsed to a rail, only its picture shows, and its name is in a tooltip
    collapsed = () => !!sidebar?.(),
    tip = createUniqueId(),
    interactive = () => "href" in props || "onClick" in props,
    // a button when it does nothing only while collapsed, as only buttons and links open a
    // tooltip; otherwise nothing to press is read out or tabbed to
    Profile = dynamic(() =>
      "href" in props ? "a" : interactive() || collapsed() ? "button" : "div",
    );
  return (
    <>
      <Profile
        {...buttonProps(props)}
        type={
          "href" in props || !(interactive() || collapsed())
            ? undefined
            : (buttonProps(props).type ?? "button")
        }
        // a button is named by who it is; text is read as it is
        aria-label={interactive() || collapsed() ? props.name : undefined}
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
          class={[
            "flex items-start gap-2.5 rounded-md px-2.5 py-2 text-sp-muted group-focus-visible:outline-2 outline-sp-accent",
            interactive() && "hover:bg-sp-hover hover:text-sp-fg",
          ]}
        >
          <Avatar name={props.name} picture={props.picture} />
          <div class="min-w-0">
            <div class="truncate font-medium">
              <span data-bone="text">{props.name}</span>
            </div>
            <div class="truncate text-xs text-sp-muted">
              <span data-bone="text">{props.email}</span>
            </div>
          </div>
        </div>
      </Profile>
      <Tooltip id={tip} side="right">
        {props.name}
        <Show when={props.email}>{(email) => <span class="text-sp-muted">{email()}</span>}</Show>
      </Tooltip>
    </>
  );
}
