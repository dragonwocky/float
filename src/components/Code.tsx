import { GitDiffIcon } from "@solar-icons/solid-v2/bold/git-diff";
import { createEffect, createMemo, createSignal, For, Show, useContext } from "solid-js";

import {
  CodeBody,
  codePadding,
  createWarnings,
  levelled,
  mono,
  paintCode,
  type CodeProps,
} from "../code";
import { createDiff, DiffLineView } from "../diff";
import { asChild, FrameBox, type Tab, type TabProps } from "../frame";
import { useLocale } from "../locale";
import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";
import InFrame from "./InFrame";
import ScrollArea from "./ScrollArea";

// a block of code, highlighted, with a button to copy it; alone, or a child of a Frame or an Editor
export default function Code(
  props: CodeProps
    & TabProps & {
      /** The code. */
      value: string;
      /** An earlier version, compared inline when its action is pressed. */
      diff?: string;
      /** For size and position. */
      class?: Class;
    },
) {
  const words = useLocale();
  let $code: HTMLElement | undefined;
  const [comparing, setComparing] = createSignal(false),
    // shown as an empty line, as a pre would hide it
    trailingNewline = () => props.value.endsWith("\n"),
    warnings = createWarnings(
      () => props.value,
      () => [...levelled(props)],
    ),
    // a trailing newline adds no line to a pre
    currentLines = createMemo(
      () => props.value.replace(/\n$/, "").split("\n").length + Number(trailingNewline()),
    ),
    shown = createDiff({
      before: () => props.diff,
      after: () => props.value,
      active: comparing,
      marks: () => props.marks,
    }),
    lines = createMemo(() => (comparing() ? shown.lines() : currentLines()));

  // only while it's shown, as its effect is the code's
  const view: Tab["view"] = (within) => {
    createEffect(
      () =>
        [
          comparing(),
          props.value,
          warnings.warnings(),
          props.lang,
          props.languages,
          props.marks,
        ] as const,
      ([isComparing, code, found, lang, languages, marks]) => {
        if (isComparing) return;
        const node = $code?.firstChild;
        if (!(node instanceof Text)) return;
        // no dots, as it's read and copied rather than indented
        const painted = paintCode(node, code, {
          lang,
          languages,
          marks,
          warnings: found,
          dots: false,
        });
        warnings.setRanges(painted.ranges);
        return painted.clear;
      },
    );
    return (
      <CodeBody
        lineNumbers={props.lineNumbers}
        lines={lines()}
        // in the version each line is from, so a removed line and the one added in its place share one
        numbers={comparing() ? shown.changes()?.map((line) => line.index + 1) : undefined}
        warnings={warnings}
        comparing={comparing()}
        copy={within.copy}
      >
        <Show
          when={!comparing()}
          fallback={
            <ScrollArea
              orientation="horizontal"
              tabindex="0"
              class="rounded-[inherit]"
              data-code
              viewport="focus-visible:outline-none"
            >
              <pre class={[mono, codePadding(props)]}>
                <For
                  each={shown.rows()}
                  fallback={<span class="text-fl-muted">{words.tooMuchChanged}</span>}
                >
                  {(row) => (
                    <DiffLineView
                      line={row.line}
                      lang={props.lang}
                      languages={props.languages}
                      marks={row.marks}
                    />
                  )}
                </For>
              </pre>
            </ScrollArea>
          }
        >
          {/* focusable, so it scrolls with the keyboard */}
          <ScrollArea
            orientation="horizontal"
            tabindex="0"
            aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
            onScroll={warnings.hide}
            class="rounded-[inherit]"
            data-code
            viewport="focus-visible:outline-none"
          >
            <pre
              onPointerMove={(event) =>
                warnings.sync(warnings.underPointer(event.clientX, event.clientY))
              }
              onPointerLeave={warnings.hideSoon}
              class={[mono, codePadding(props)]}
            >
              {/* around the code, as only what's in a bone hides its highlights' colours */}
              <span data-bone="text">
                <code
                  ref={(el) => ($code = el)}
                  class={
                    trailingNewline()
                    && "after:block after:h-6 after:select-none after:content-['']"
                  }
                >
                  {props.value}
                </code>
              </span>
            </pre>
          </ScrollArea>
        </Show>
      </CodeBody>
    );
  };
  const tab: Tab = {
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    // what's shown: each line marked kept, removed or added, as a unified diff's are
    text: () =>
      (comparing()
        ? shown
            .changes()
            ?.map((line) => `${line.sign}${line.text}`)
            .join("\n")
        : undefined) ?? props.value,
    copyLabel: () => (comparing() ? words.copyDiff : undefined),
    actions: () =>
      props.diff === undefined ? undefined : (
        <Button
          size="small"
          label={comparing() ? words.hideDiff : words.showDiff}
          pressed={comparing()}
          onClick={() => setComparing((value) => !value)}
        >
          <Icon>
            <GitDiffIcon />
          </Icon>
        </Button>
      ),
    view,
  };
  return useContext(InFrame) === "child" ? (
    asChild(tab)
  ) : (
    <FrameBox tab={tab} class={props.class} />
  );
}
