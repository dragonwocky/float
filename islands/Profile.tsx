import { createUniqueId, Show } from "solid-js";

import type { Class } from "../types";
import { collapsed } from "./Sidebar";
import Tooltip, { interestTrigger } from "./Tooltip";

// who's signed in, for the sidebar's footer
export default function Profile(props: {
  name: string;
  email?: string;
  picture?: string;
  class?: Class;
}) {
  const tip = createUniqueId();
  return (
    <>
      {/* a button, as only buttons and links can open a tooltip */}
      <button
        type="button"
        aria-label={props.name}
        interestfor={collapsed() ? tip : undefined}
        class={["group block pl-4 text-left text-sm outline-none", interestTrigger, props.class]}
      >
        <div class="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sp-muted hover:bg-sp-hover hover:text-sp-fg group-focus-visible:outline-2 outline-sp-accent">
          {/* centred on the links' icons */}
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
          <div class="min-w-0">
            <div class="truncate font-medium">
              <span data-bone="text">{props.name}</span>
            </div>
            <div class="truncate text-xs text-sp-muted">
              <span data-bone="text">{props.email}</span>
            </div>
          </div>
        </div>
      </button>
      <Tooltip id={tip} side="right">
        {props.name}
        <Show when={props.email}>{(email) => <span class="text-sp-muted">{email()}</span>}</Show>
      </Tooltip>
    </>
  );
}
