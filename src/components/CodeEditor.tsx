import { DoubleAltArrowDownIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-down";
import { DoubleAltArrowUpIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-up";
import type { JSX } from "@solidjs/web";
import { createEffect, createMemo, createSignal, For, Show } from "solid-js";

import { conflictsIn, type Conflict } from "../changes";
import {
  CodeFrame,
  codePadding,
  createWarnings,
  levelled,
  mono,
  paintCode,
  showsContent,
  SPACES,
  type CodeProps,
  type Marked,
  type Warning,
} from "../code";
import type { Mark } from "../highlight";
import { useLocale } from "../locale";
import Button from "./Button";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

export default function CodeEditor(
  props: CodeProps & {
    label: string;
    value: string;
    setValue: (value: string) => void;
    toolbar?: JSX.Element;
    actions?: JSX.Element;
  },
) {
  const words = useLocale();
  let $pre: HTMLPreElement | undefined,
    $textarea: HTMLTextAreaElement | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  // changes left between conflict markers, e.g. from withConflicts, which it can't be saved with
  const conflicts = createMemo(() => conflictsIn(props.value)),
    // which are resolved as code, whatever the file shows
    content = createMemo(() => !conflicts().length && showsContent(props)),
    starts = createMemo(() => {
      const at = [0];
      for (let i = 0; i < props.value.length; i++) if (props.value[i] === "\n") at.push(i + 1);
      return at;
    }),
    warnings = createWarnings(
      () => props.value,
      () => [
        ...levelled(props),
        ...conflicts().map((conflict): Marked => {
          const line = conflict.open >= 0 ? conflict.open : conflict.close,
            start = starts()[line];
          return {
            start,
            end: start + props.value.split("\n")[line].length,
            level: "error",
            title: words.resolveChanges,
            detail: words.resolveChangesDetail,
          };
        }),
      ],
    ),
    lines = createMemo(() => props.value.split("\n").length),
    // each line's side of a change, to tint it
    sides = createMemo(() => {
      const found = conflicts();
      if (!found.length) return [];
      const rows: ("before" | "after" | undefined)[] = Array.from({ length: lines() });
      for (const { open, split, close } of found) {
        if (open < 0) continue;
        const end = close < 0 ? lines() - 1 : close;
        for (let i = open; i <= end; i++) rows[i] = split >= 0 && i > split ? "after" : "before";
      }
      return rows;
    }),
    // the change the caret's in, else the first that can be resolved by a side
    [caret, setCaret] = createSignal(0),
    current = createMemo((): Conflict | undefined => {
      const whole = conflicts().filter((c) => c.open >= 0 && c.split >= 0 && c.close >= 0),
        line = starts().findLastIndex((start) => start <= caret());
      return whole.find((c) => c.open <= line && line <= c.close) ?? whole[0];
    }),
    keep = (side: "before" | "after") => {
      const conflict = current(),
        el = $textarea;
      if (!conflict || !el) return;
      const { open, split, close } = conflict,
        all = props.value.split("\n"),
        kept = side === "before" ? all.slice(open + 1, split) : all.slice(split + 1, close);
      // only the change's lines are replaced, so undo has the least to put back
      let from = starts()[open],
        to = starts()[close] + all[close].length;
      // with nothing kept, a line break goes too, as resolve's lines do
      if (!kept.length) {
        if (close + 1 < all.length) to++;
        else if (open > 0) from--;
      }
      const text = kept.join("\n");
      el.focus();
      el.setSelectionRange(from, to);
      // execCommand keeps native undo
      if (!document.execCommand("insertText", false, text)) {
        el.setRangeText(text, from, to, "end");
        props.setValue(el.value);
      }
      setCaret(from);
    };

  // an error stops its form being submitted, as a change left to resolve does; a warning or an
  // info doesn't
  const invalid = createMemo(() => {
    const changes = conflicts().length,
      errors = props.errors?.length ?? 0;
    return changes ? words.resolveFirst(changes) : errors ? words.fixFirst(errors) : "";
  });
  createEffect(
    () => [invalid(), content()] as const,
    ([message]) => $textarea?.setCustomValidity(message),
  );

  createEffect(
    () =>
      [
        props.value,
        warnings.warnings(),
        props.lang,
        props.languages,
        props.marks,
        content(),
      ] as const,
    ([code, found, lang, languages, marks, content]) => {
      if (content) return;
      const node = $pre?.firstChild;
      if (!(node instanceof Text)) return;
      // dotted, as indentation is edited here
      const painted = paintCode(node, code, {
        lang,
        languages,
        marks,
        warnings: found,
        dots: true,
      });
      warnings.setRanges(painted.ranges);
      return painted.clear;
    },
  );

  // keyboard users get the popover by moving the caret into the warning
  const underCaret = (el: HTMLTextAreaElement) =>
      document.activeElement === el
        ? warnings
            .ranges()
            .find(
              ([warning]) => el.selectionStart >= warning.start && el.selectionStart <= warning.end,
            )
        : undefined,
    sync = (el: HTMLTextAreaElement, pointer?: { x: number; y: number }) =>
      warnings.sync((pointer && warnings.underPointer(pointer.x, pointer.y)) ?? underCaret(el));

  const onKeyDown = (event: KeyboardEvent & { currentTarget: HTMLTextAreaElement }) => {
    if (event.key === "Escape") {
      warnings.hide();
      return void (escaped = true);
    }
    if (event.key !== "Tab" || event.shiftKey || escaped) return void (escaped = false);
    event.preventDefault();
    // execCommand keeps native undo; setRangeText is the fallback
    if (!document.execCommand("insertText", false, "  ")) {
      const el = event.currentTarget;
      el.setRangeText("  ", el.selectionStart, el.selectionEnd, "end");
      props.setValue(el.value);
    }
  };

  return (
    <>
      <CodeFrame
        {...props}
        code={props.value}
        content={content()}
        lines={lines()}
        warnings={warnings}
        toolbar={
          <>
            <Show when={current()}>
              <>
                <Button size="small" label={words.keepAbove} onClick={() => keep("before")}>
                  <Icon>
                    <DoubleAltArrowUpIcon />
                  </Icon>
                </Button>
                <Button size="small" label={words.keepBelow} onClick={() => keep("after")}>
                  <Icon>
                    <DoubleAltArrowDownIcon />
                  </Icon>
                </Button>
              </>
            </Show>
            {props.toolbar}
          </>
        }
      >
        {/* the box scrolls across, rather than the textarea, which grows to fit what's typed */}
        <ScrollArea
          orientation="horizontal"
          onScroll={warnings.hide}
          class="rounded-[inherit]"
          content="relative"
        >
          <Show when={sides().length}>
            <div aria-hidden="true" class="absolute inset-0 pt-3 pointer-events-none">
              <For each={sides()}>
                {(side) => (
                  <div
                    class={[
                      "h-6",
                      side === "before" && "bg-fl-danger/10",
                      side === "after" && "bg-fl-success/10",
                    ]}
                  />
                )}
              </For>
            </div>
          </Show>
          {/* the coloured copy the transparent textarea is typed over */}
          <pre
            ref={(el) => ($pre = el)}
            aria-hidden="true"
            class={["absolute inset-0 m-0 pointer-events-none", mono, codePadding(props)]}
          >
            {/* a trailing newline only shows as a line with something after it */}
            {`${props.value.replace(SPACES, (run) => "·".repeat(run.length))}\n`}
          </pre>
          <textarea
            ref={(el) => ($textarea = el)}
            data-code
            aria-label={props.label}
            aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            wrap="off"
            value={props.value}
            onInput={(event) => {
              props.setValue(event.currentTarget.value);
              setCaret(event.currentTarget.selectionStart);
            }}
            onKeyDown={onKeyDown}
            onKeyUp={(event) => {
              setCaret(event.currentTarget.selectionStart);
              if (event.key !== "Escape") sync(event.currentTarget);
            }}
            onClick={(event) => {
              setCaret(event.currentTarget.selectionStart);
              sync(event.currentTarget, { x: event.clientX, y: event.clientY });
            }}
            onPointerMove={(event) =>
              sync(event.currentTarget, { x: event.clientX, y: event.clientY })
            }
            onPointerLeave={warnings.hideSoon}
            onBlur={warnings.hideSoon}
            class={[
              "relative block m-0 min-w-full min-h-64 field-sizing-content resize-none bg-transparent outline-none",
              mono,
              codePadding(props),
              "text-transparent caret-fl-fg selection:bg-fl-accent/25 selection:text-transparent",
            ]}
          />
        </ScrollArea>
      </CodeFrame>
      {/* the code's errors stop its form while its file shows something else too */}
      <Show when={content() && invalid()}>
        {(message) => <Invalid label={props.label} message={message()} />}
      </Show>
    </>
  );
}

// a field that's only there to stop its form, and say why
function Invalid(props: { label: string; message: string }) {
  let $field: HTMLTextAreaElement | undefined;
  createEffect(
    () => props.message,
    (message) => $field?.setCustomValidity(message),
  );
  return (
    <textarea ref={(el) => ($field = el)} aria-label={props.label} tabindex="-1" class="sr-only" />
  );
}

export { type Mark, type Warning };
