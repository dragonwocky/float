import { AltArrowLeftIcon } from "@solar-icons/solid-v2/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import { createEffect, createUniqueId, For, Show } from "solid-js";

import { useLocale } from "../locale";
import { pagesShown } from "../pagination";
import { indicatorClass, slideBetween } from "../styles";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";

// moves between the pages of a table or list, numbered from 1; nothing while there's only one
export default function Pagination(props: {
  /** Names what it pages through, e.g. "Activity pages". */
  label: string;
  /** The page shown, from 1. */
  page: number;
  /** How many there are. */
  pages: number;
  /** Called with the page to show. */
  setPage: (page: number) => void;
  /**
   * The back arrow's label, e.g. "Newer changes".
   * @default "Previous page"
   */
  previous?: string;
  /**
   * The forward arrow's label, e.g. "Older changes".
   * @default "Next page"
   */
  next?: string;
  /** For position. */
  class?: Class;
}) {
  const words = useLocale(),
    // as Tabs': each number's own, which the background follows
    uid = createUniqueId(),
    anchor = (page: number) => `--page-${uid}-${page}`,
    current = () => $nav?.querySelector("[aria-current]")?.getBoundingClientRect();
  let $nav: HTMLElement | undefined,
    // where the current page's number was, before the numbers shift to centre the new one
    from: DOMRect | undefined;
  const go = (page: number) => {
    from = current();
    props.setPage(page);
  };
  createEffect(
    () => props.page,
    () => {
      const was = from;
      from = undefined;
      // once the new number is current, before it's drawn
      requestAnimationFrame(() => $nav && slideBetween($nav, was, current()));
    },
  );
  return (
    <Show when={props.pages > 1}>
      <nav
        ref={(el) => ($nav = el)}
        aria-label={props.label}
        style={{ "--fl-indicator": anchor(props.page) }}
        class={["relative flex items-center justify-end gap-1", indicatorClass, props.class]}
      >
        <Button
          size="small"
          label={props.previous ?? words.previousPage}
          disabled={props.page <= 1}
          onClick={() => go(props.page - 1)}
        >
          <Icon>
            <AltArrowLeftIcon />
          </Icon>
        </Button>
        <For each={pagesShown(props.page, props.pages)}>
          {(item) =>
            item === "…" ? (
              <span aria-hidden="true" class="px-1 text-sm text-fl-muted">
                …
              </span>
            ) : (
              // positioned, so it's drawn over the background
              <span class="relative flex" style={{ "anchor-name": anchor(item) }}>
                <Button
                  size="small"
                  current={props.page === item}
                  onClick={() => go(item)}
                  class="tabular-nums supports-[position-anchor:--a]:aria-[current]:bg-transparent"
                >
                  <span class="sr-only">{words.page(item)}</span>
                  <span aria-hidden="true">{item}</span>
                </Button>
              </span>
            )
          }
        </For>
        <Button
          size="small"
          label={props.next ?? words.nextPage}
          disabled={props.page >= props.pages}
          onClick={() => go(props.page + 1)}
        >
          <Icon>
            <AltArrowRightIcon />
          </Icon>
        </Button>
      </nav>
    </Show>
  );
}
