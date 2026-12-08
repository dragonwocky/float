import ArrowDown from "@lucide/solid/icons/arrow-down";
import ArrowUp from "@lucide/solid/icons/arrow-up";
import { createSignal, createUniqueId, onSettled, type ParentProps } from "solid-js";

import { duration } from "../motion";
import type { Class } from "../types";
import Action from "./Action";
import Heading from "./Heading";
import Icon from "./Icon";
import Stack from "./Stack";

// the sections scrolled through with $section's arrows: those in the same Page, in order
const siblings = ($section: HTMLElement) => [
  ...($section.closest("main") ?? document).querySelectorAll<HTMLElement>("[data-fl-section]"),
];

const labels = { [-1]: "Previous section", 1: "Next section" };

// a part of a page, with its title, at least as tall as the Page, which snaps to it as it's
// scrolled; its arrows go to the section before and after it
export default function Section(
  props: ParentProps<{
    title: string;
    // to link to it with a #hash
    id?: string;
    class?: Class;
  }>,
) {
  let $section: HTMLElement | undefined;
  const heading = createUniqueId(),
    [first, setFirst] = createSignal(true),
    [last, setLast] = createSignal(true),
    go = (by: -1 | 1) => {
      const all = siblings($section!),
        to = all[all.indexOf($section!) + by];
      if (!to) return;
      to.scrollIntoView({ behavior: duration(1) ? "smooth" : "instant", block: "start" });
      // on to its arrow the same way, so pressing again keeps going; or it, at the end
      const arrow = to.querySelector<HTMLButtonElement>(
        `button[aria-label="${labels[by]}"]:not(:disabled)`,
      );
      (arrow ?? to).focus({ preventScroll: true });
    };
  // once the sections around it are in the page
  onSettled(() => {
    const all = siblings($section!);
    setFirst(all[0] === $section);
    setLast(all.at(-1) === $section);
  });
  return (
    <section
      ref={(el) => ($section = el)}
      id={props.id}
      data-fl-section
      aria-labelledby={heading}
      tabindex={-1}
      class={[
        "snap-start outline-none min-h-[100cqh]",
        // before another, the Page's bottom padding too, so the next starts out of sight
        "[&:has(~[data-fl-section])]:min-h-[calc(100cqh+var(--fl-page-pad,0px))]",
        props.class,
      ]}
    >
      <Stack>
        <Stack direction="horizontal" gap="group" justify="between">
          <Heading level={2} id={heading}>
            {props.title}
          </Heading>
          <Stack direction="horizontal" gap="related">
            <Action label={labels[-1]} disabled={first()} onClick={() => go(-1)}>
              <Icon>
                <ArrowUp />
              </Icon>
            </Action>
            <Action label={labels[1]} disabled={last()} onClick={() => go(1)}>
              <Icon>
                <ArrowDown />
              </Icon>
            </Action>
          </Stack>
        </Stack>
        <div>{props.children}</div>
      </Stack>
    </section>
  );
}
