import ChevronLeft from "@lucide/solid/icons/chevron-left";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import { For, Show } from "solid-js";

import { useStrings } from "../strings";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";

// the first, last and nearby pages, with a gap where the rest are
const pagesShown = (page: number, pages: number): (number | "…")[] => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const kept = [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((i) => i >= 1 && i <= pages)
    .sort((a, b) => a - b);
  return kept.flatMap((i, at) => (at && i - kept[at - 1] > 1 ? ["…" as const, i] : [i]));
};

console.assert(pagesShown(5, 10).join() === "1,…,4,5,6,…,10", "a gap either side");
console.assert(pagesShown(1, 10).join() === "1,2,…,10", "no page before the first");

// moves between the pages of a table or list, numbered from 1; nothing while there's only one
export default function Pagination(props: {
  // names what it pages through, e.g. "Activity pages"
  label: string;
  page: number;
  pages: number;
  setPage: (page: number) => void;
  // its arrows' labels, e.g. "Newer changes"
  previous?: string;
  next?: string;
  class?: Class;
}) {
  const words = useStrings();
  const arrow = "flex size-8 items-center justify-center p-0";
  return (
    <Show when={props.pages > 1}>
      <nav aria-label={props.label} class={["flex items-center justify-end gap-1", props.class]}>
        <Button
          size="sm"
          label={props.previous ?? words.previousPage}
          disabled={props.page <= 1}
          onClick={() => props.setPage(props.page - 1)}
          class={arrow}
        >
          <Icon>
            <ChevronLeft />
          </Icon>
        </Button>
        <For each={pagesShown(props.page, props.pages)}>
          {(item) =>
            item === "…" ? (
              <span aria-hidden="true" class="px-1 text-sm text-fl-muted">
                …
              </span>
            ) : (
              <button
                type="button"
                aria-label={words.page(item)}
                aria-current={props.page === item ? "page" : undefined}
                onClick={() => props.setPage(item)}
                class={[
                  "min-w-8 h-8 px-2 rounded-md text-sm tabular-nums cursor-pointer",
                  props.page === item
                    ? "bg-fl-selected text-fl-fg font-medium"
                    : "text-fl-muted hover:bg-fl-hover hover:text-fl-fg",
                ]}
              >
                {item}
              </button>
            )
          }
        </For>
        <Button
          size="sm"
          label={props.next ?? words.nextPage}
          disabled={props.page >= props.pages}
          onClick={() => props.setPage(props.page + 1)}
          class={arrow}
        >
          <Icon>
            <ChevronRight />
          </Icon>
        </Button>
      </nav>
    </Show>
  );
}
