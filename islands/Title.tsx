import ChevronRight from "@lucide/solid/icons/chevron-right";
import { Show, type ParentProps } from "solid-js";

import Heading from "./Heading";

// the top of every page: where it is, as its heading, with its actions on the right
export default function Title(
  props: ParentProps<{ title: string; parent?: { label: string; href: string } }>,
) {
  return (
    // as tall with actions as without, so titles don't move between pages
    <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 min-h-9 mb-6">
      <div class="flex flex-wrap items-center gap-x-2 gap-y-3 min-w-0">
        <Show when={props.parent}>
          {(parent) => (
            <nav aria-label="Breadcrumb" class="flex items-center gap-2">
              <a
                href={parent().href}
                class="font-display font-semibold text-2xl text-sp-muted transition hover:text-sp-fg"
              >
                {parent().label}
              </a>
              <ChevronRight aria-hidden="true" class="size-5 shrink-0 text-sp-subtle" />
            </nav>
          )}
        </Show>
        <Heading class="min-w-0">{props.title}</Heading>
      </div>
      {props.children}
    </div>
  );
}
