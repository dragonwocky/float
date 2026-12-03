import ChevronRight from "@lucide/solid/icons/chevron-right";
import { createEffect, onSettled, Show, type ParentProps } from "solid-js";

import { navigated } from "../router";
import type { Class } from "../types";
import Heading from "./Heading";
import Icon from "./Icon";
import Stack from "./Stack";

// the document's own title, which each page's is put before
const site = document.title;

// the top of every page: where it is, as its heading, with its actions on the right
export default function Title(
  props: ParentProps<{ title: string; parent?: { label: string; href: string }; class?: Class }>,
) {
  let $title: HTMLDivElement | undefined;
  createEffect(
    () => props.title,
    (title) => void (document.title = site ? `${title} – ${site}` : title),
  );
  // after following a link, so screen readers start from the new page
  onSettled(() => {
    if (navigated()) $title?.querySelector("h1")?.focus({ preventScroll: true });
  });
  return (
    // as tall with actions as without, so titles don't move between pages
    <Stack
      direction="horizontal"
      gap="group"
      justify="between"
      class={["min-h-9 mb-6", props.class]}
    >
      <div ref={(el) => ($title = el)} class="flex flex-wrap items-center gap-x-2 gap-y-3 min-w-0">
        <Show when={props.parent}>
          {(parent) => (
            <nav aria-label="Breadcrumb" class="flex items-center gap-2">
              <a
                href={parent().href}
                data-bone="text"
                class="font-display font-semibold text-2xl text-sp-muted hover:text-sp-fg"
              >
                {parent().label}
              </a>
              <span class="flex text-xl text-sp-subtle">
                <Icon>
                  <ChevronRight />
                </Icon>
              </span>
            </nav>
          )}
        </Show>
        <div class="min-w-0">
          <Heading level={1}>{props.title}</Heading>
        </div>
      </div>
      {props.children}
    </Stack>
  );
}
