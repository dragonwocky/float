import { ArrowDownIcon } from "@solar-icons/solid-v2/bold/arrow-down";
import { ArrowUpIcon } from "@solar-icons/solid-v2/bold/arrow-up";
import type { JSX } from "@solidjs/web";
import { createSignal, createUniqueId, onSettled, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import { duration } from "../motion";
import type { Class } from "../types";
import Button from "./Button";
import Heading from "./Heading";
import Icon from "./Icon";
import Stack from "./Stack";

// what a section is one of: the section it's in, or the Page
const scope = ($section: HTMLElement) =>
    $section.parentElement?.closest<HTMLElement>("[data-fl-section], [role=main]") ?? document.body,
  // the sections scrolled through with $section's arrows: those beside it, in order, without
  // those in them, e.g. an example's
  siblings = ($section: HTMLElement) => {
    const within = scope($section);
    return [...within.querySelectorAll<HTMLElement>("[data-fl-section]")].filter(
      (el) => scope(el) === within,
    );
  };

// the id of the Page's section across the middle of it, e.g. for the Sidebar's link to it
const [seenSection, setSeenSection] = createSignal<string>(),
  // each Page, followed once by its first section
  followed = new WeakSet<HTMLElement>(),
  follow = ($page: HTMLElement) => {
    if (followed.has($page)) return;
    followed.add($page);
    let frame = 0;
    const read = () => {
      const middle = $page.getBoundingClientRect().top + $page.clientHeight / 2,
        all = [...$page.querySelectorAll<HTMLElement>("[data-fl-section]")].filter(
          (el) => scope(el) === $page,
        ),
        passed = all.filter((el) => el.getBoundingClientRect().top <= middle);
      // at the bottom, the last, which short sections may leave below the middle
      const bottom = $page.scrollTop + $page.clientHeight >= $page.scrollHeight - 1;
      setSeenSection((bottom ? all.at(-1) : passed.at(-1))?.id || undefined);
    };
    $page.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(read);
      },
      { passive: true },
    );
    read();
  };

// a part of a page, with its title, at least as tall as the Page unless natural, which snaps to
// it as it's scrolled; its arrows go to the section before and after it
export default function Section(
  props: ParentProps<{
    /** What's in it. */
    children?: JSX.Element;
    /** Its heading, an `<h2>`, in sentence case. */
    title: string;
    /** To link to it with a `#hash`, from this page or another. */
    id?: string;
    /**
     * As tall as what's in it, rather than at least as tall as the Page, and scrolled past freely,
     * rather than snapped to, e.g. for sections of any length one after another, as on this site.
     * @default false
     */
    natural?: boolean;
    /** For position. */
    class?: Class;
  }>,
) {
  const words = useLocale();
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
      const arrow = to.querySelector<HTMLButtonElement>(`button[data-go="${by}"]:not(:disabled)`);
      (arrow ?? to).focus({ preventScroll: true });
    };
  // once the sections around it are in the page
  onSettled(() => {
    const all = siblings($section!);
    setFirst(all[0] === $section);
    setLast(all.at(-1) === $section);
    const within = scope($section!);
    if (within.matches("[role=main]")) follow(within);
  });
  return (
    <section
      ref={(el) => ($section = el)}
      id={props.id}
      data-fl-section
      aria-labelledby={heading}
      tabindex={-1}
      class={[
        "outline-none",
        !props.natural && [
          "snap-start min-h-[100cqh]",
          // before another, the Page's bottom padding too, so the next starts out of sight
          // not :has(~), which restyles the page on every change
          "[&:not(:nth-last-child(1_of_[data-fl-section]))]:min-h-[calc(100cqh+var(--fl-page-pad,0px))]",
        ],
        props.class,
      ]}
    >
      <Stack gap="group">
        <Stack orientation="horizontal" gap="group" justify="between">
          <Heading level={2} id={heading}>
            {props.title}
          </Heading>
          <Stack orientation="horizontal" gap="related">
            <Button
              size="small"
              label={words.previousSection}
              data-go="-1"
              disabled={first()}
              onClick={() => go(-1)}
            >
              <Icon>
                <ArrowUpIcon />
              </Icon>
            </Button>
            <Button
              size="small"
              label={words.nextSection}
              data-go="1"
              disabled={last()}
              onClick={() => go(1)}
            >
              <Icon>
                <ArrowDownIcon />
              </Icon>
            </Button>
          </Stack>
        </Stack>
        <div>{props.children}</div>
      </Stack>
    </section>
  );
}

export { seenSection };
