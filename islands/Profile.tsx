import { dynamic } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import { buttonProps, type ButtonProps, interestTrigger } from "../styles";
import { collapsed } from "./Sidebar";
import Tooltip from "./Tooltip";

// who's signed in, for the sidebar's footer; pressed, it goes to its href or calls its onClick
export default function Profile(
  props: ButtonProps<{ name: string; email?: string; picture?: string }>,
) {
  const tip = createUniqueId(),
    // a button even when it does nothing, as only buttons and links can open a tooltip
    Profile = dynamic(() => ("href" in props ? "a" : "button")),
    interactive = () => "href" in props || "onClick" in props;
  return (
    <>
      <Profile
        {...buttonProps(props)}
        type={"href" in props ? undefined : (buttonProps(props).type ?? "button")}
        aria-label={props.name}
        interestfor={collapsed() ? tip : undefined}
        class={[
          "group block pl-4 text-left text-sm outline-none",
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
          {/* a line tall, so it centres on the name's line, as an Icon does; and on the links' icons */}
          <span class="flex items-center shrink-0 h-lh">
            <div
              data-bone
              class="relative flex items-center justify-center shrink-0 size-5 rounded-full overflow-hidden bg-sp-selected text-xs text-sp-fg font-medium"
            >
              {/* under the picture, so it shows if that's missing or fails to load */}
              <span aria-hidden="true">{props.name.charAt(0).toUpperCase()}</span>
              <Show when={props.picture}>
                {(src) => (
                  <img
                    src={src()}
                    alt=""
                    referrerpolicy="no-referrer"
                    onError={(event) => (event.currentTarget.hidden = true)}
                    class="absolute inset-0 size-full object-cover bg-sp-surface"
                  />
                )}
              </Show>
            </div>
          </span>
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
