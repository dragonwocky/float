import { MenuDotsIcon } from "@solar-icons/solid-v2/bold/menu-dots";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import type { JSX } from "@solidjs/web";
import {
  createEffect,
  createSignal,
  For,
  onCleanup,
  onSettled,
  Show,
  type ParentProps,
} from "solid-js";

import { useLocale } from "../locale";
import { navigated, route, relative } from "../router";
import type { Class } from "../types";
import Button from "./Button";
import Heading from "./Heading";
import Icon from "./Icon";
import Menu, { MenuItems, MenuTrigger } from "./Menu";
import Stack from "./Stack";
import Text from "./Text";

type Crumb = {
  /** The page's name. */
  label: string;
  /** Where it is. */
  href: string;
};

// the document's own title, which each page's trail is put before
const site = document.title,
  crumbClass = "font-display font-bold text-3xl";

// the top of every page: its heading, under the pages it's in, with its actions on the right
export default function Title(
  props: ParentProps<{
    /** The page's actions, side by side on the right. */
    children?: JSX.Element;
    /** The page's name. */
    title: string;
    /**
     * The pages it's under, outermost first, linked before it as breadcrumbs; in a menu before it
     * when they don't fit beside it on one line.
     */
    parents?: Crumb[];
    /** What the page is for, in a sentence or two, under its heading. */
    description?: JSX.Element;
    /** For position. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  let $title: HTMLDivElement | undefined, $full: HTMLDivElement | undefined;
  // the trail's too wide for one line, so its parents are a menu before the title
  const [collapsed, setCollapsed] = createSignal(false);
  // as the space for it changes, or the trail's own size, e.g. as its fonts load
  const observer = new ResizeObserver(() =>
    setCollapsed(!!$full?.isConnected && !!$title && $full.offsetWidth > $title.clientWidth),
  );
  onCleanup(() => observer.disconnect());
  // the first on the page names it, so a Title further down, e.g. in an example, doesn't
  const first = () =>
    !!$title && document.querySelector("[role=main] h1") === $title.querySelector("h1");
  createEffect(
    () => [props.title, ...(props.parents ?? []).map((crumb) => crumb.label).reverse()],
    // once it's in the document, so it can tell if it's first
    (trail) =>
      void requestAnimationFrame(() => {
        // once, e.g. on a home page titled as the site is
        if (first())
          document.title = [...trail, ...(site && site !== trail.at(-1) ? [site] : [])].join(" – ");
      }),
  );
  // after following a link, so screen readers start from the new page
  onSettled(() => {
    if (navigated() && first()) $title?.querySelector("h1")?.focus({ preventScroll: true });
  });
  return (
    <div class={props.class}>
      {/* as tall with actions as without, so titles don't move between pages */}
      <Stack orientation="horizontal" gap="group" justify="between" class="min-h-9">
        <div
          ref={(el) => {
            $title = el;
            observer.observe(el);
          }}
          class="relative grow min-w-0"
        >
          <Show when={props.parents?.length} fallback={<Heading level={1}>{props.title}</Heading>}>
            {/* full line boxes, so each chevron centres on the first line of a title that wraps */}
            <nav aria-label={words.breadcrumbs} data-untrimmed>
              {/* wraps whole steps onto more lines, rather than squeezing them; collapsed, a long
                title wraps beside the menu, not under it */}
              <ol
                class={[
                  "flex gap-x-2 gap-y-1",
                  collapsed() ? "items-start" : "flex-wrap items-center",
                ]}
              >
                <Show when={collapsed()}>
                  {/* a crumb's line tall, so it's centred as the chevrons are, without its font,
                    which its items would take */}
                  <li class="flex items-center h-lh text-3xl">
                    <Menu>
                      <MenuTrigger size="small" label={words.breadcrumbs} class="text-fl-muted">
                        <Icon>
                          <MenuDotsIcon />
                        </Icon>
                      </MenuTrigger>
                      <MenuItems>
                        <For each={props.parents}>
                          {/* a Button puts the app's base on its href itself */}
                          {(crumb) => <Button href={crumb.href}>{crumb.label}</Button>}
                        </For>
                      </MenuItems>
                    </Menu>
                  </li>
                </Show>
                <For each={collapsed() ? [] : props.parents}>
                  {(crumb, i) => (
                    <li class="flex items-start gap-2 min-w-0 max-w-full">
                      <Show when={i() > 0}>
                        <Chevron />
                      </Show>
                      <a
                        href={relative(crumb.href)}
                        data-bone="text"
                        class={[
                          crumbClass,
                          // on one line, cut short only if wider than the whole trail
                          "truncate",
                          "text-fl-muted hover:text-fl-fg hover:underline underline-offset-4 decoration-2",
                        ]}
                      >
                        {crumb.label}
                      </a>
                    </li>
                  )}
                </For>
                <li class="flex items-start gap-2 min-w-0">
                  <Chevron />
                  <Heading level={1}>
                    <a href={relative(route().pathname)} aria-current="page">
                      {props.title}
                    </a>
                  </Heading>
                </li>
              </ol>
            </nav>
            {/* the whole trail on one line, unseen, to tell whether it fits; clipped, so the page
              doesn't scroll to it */}
            <div
              aria-hidden="true"
              class="invisible absolute inset-0 overflow-clip pointer-events-none"
            >
              <div
                ref={(el) => {
                  $full = el;
                  observer.observe(el);
                }}
                class="flex gap-2 w-max whitespace-nowrap"
              >
                <For each={props.parents}>
                  {(crumb) => (
                    <>
                      <span class={crumbClass}>{crumb.label}</span>
                      <Chevron />
                    </>
                  )}
                </For>
                <span class={crumbClass}>{props.title}</span>
              </div>
            </div>
          </Show>
        </div>
        {/* together on the right, however many there are */}
        <Stack orientation="horizontal" gap="related">
          {props.children}
        </Stack>
      </Stack>
      {/* a step larger than body text, so it reads first; muted, so it's apart from the body */}
      <Show when={props.description}>
        <Text tone="muted" size="large" class="mt-3">
          {props.description}
        </Text>
      </Show>
    </div>
  );
}

// a divider, which screen readers skip; centred on the first line of the step after it
function Chevron() {
  return (
    <span class={["flex items-center h-lh text-fl-subtle", crumbClass]}>
      <span class="flex text-2xl">
        <Icon>
          <AltArrowRightIcon />
        </Icon>
      </span>
    </span>
  );
}

export { type Crumb };
