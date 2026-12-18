import { CheckReadIcon } from "@solar-icons/solid-v2/linear/check-read";
import { createEffect, createMemo, createSignal, For, Show, untrack } from "solid-js";

import { conflictsIn, withConflicts, type Conflict } from "../changes";
import {
  CodeBody,
  codePadding,
  createWarnings,
  levelled,
  mono,
  paintCode,
  SPACES,
  type CodeProps,
  type Marked,
  type Warning,
} from "../code";
import { asEditor, fieldOf, type Tab, type TabProps } from "../frame";
import type { Mark } from "../highlight";
import { useLocale } from "../locale";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

type CodeFieldProps = CodeProps & {
  /** Its code; unset, it keeps what's typed itself. */
  value?: string;
  /** Called with it as it's edited. */
  setValue?: (value: string) => void;
  /**
   * The current version, e.g. the one saved, which `value` is merged into as incoming: each change
   * between them is shown in the text, between git's conflict markers, the current side above and
   * the incoming below, with Keep current and Keep incoming on their markers; the value is given
   * each change once all are resolved, and its form can't be submitted until they are. Without it,
   * conflict markers are text like any other.
   */
  merge?: string;
  /** Shown while it's empty. */
  placeholder?: string;
};

// text as it's written, in an Editor, highlighted as it's typed
export default function CodeEditor(props: TabProps & CodeFieldProps) {
  const code = createCodeField(props);
  return asEditor({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    text: code.text,
    invalid: code.invalid,
    view: code.view,
  });
}

// its value, what's wrong with it, and how it's drawn; kept while another tab's shown. a RichEditor
// has one too, for changes left to resolve
function createCodeField(props: CodeFieldProps) {
  const words = useLocale(),
    // kept here too, for what the caller doesn't keep
    [own, setOwn] = createSignal(""),
    // the text with changes from merge left to resolve, kept here so the value never holds them;
    // merged again as merge changes
    [draft, setDraft] = createSignal<string | undefined>(() => {
      if (props.merge === undefined) return undefined;
      const merged = withConflicts(
        props.merge,
        untrack(() => props.value ?? own()),
      );
      return conflictsIn(merged).length ? merged : undefined;
    }),
    text = () => draft() ?? props.value ?? own(),
    setText = (to: string) => {
      // e.g. a change undone after it was resolved
      if (props.merge !== undefined && conflictsIn(to).length) return void setDraft(to);
      setDraft(undefined);
      if (props.value === undefined) setOwn(to);
      props.setValue?.(to);
    };
  let $pre: HTMLPreElement | undefined,
    $textarea: HTMLTextAreaElement | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  // changes from merge left to resolve, which it can't be saved with; without merge, git's markers
  // are text like any other
  const conflicts = createMemo(() => {
      const merged = draft();
      return merged === undefined ? [] : conflictsIn(merged);
    }),
    starts = createMemo(() => {
      const at = [0];
      const code = text();
      for (let i = 0; i < code.length; i++) if (code[i] === "\n") at.push(i + 1);
      return at;
    }),
    warnings = createWarnings(text, () => [
      ...levelled(props),
      ...conflicts().map((conflict): Marked => {
        const line = conflict.open >= 0 ? conflict.open : conflict.close,
          start = starts()[line];
        return {
          start,
          end: start + text().split("\n")[line].length,
          level: "error",
          title: words.resolveChanges,
          detail: words.resolveChangesDetail,
        };
      }),
    ]),
    lines = createMemo(() => text().split("\n").length),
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
    // each change with both sides, which a side can resolve
    whole = createMemo(() =>
      conflicts().filter((c) => c.open >= 0 && c.split >= 0 && c.close >= 0),
    ),
    keep = (conflict: Conflict, side: "before" | "after") => {
      const el = $textarea;
      if (!el) return;
      const { open, split, close } = conflict,
        all = text().split("\n"),
        kept = side === "before" ? all.slice(open + 1, split) : all.slice(split + 1, close);
      // only the change's lines are replaced, so undo has the least to put back
      let from = starts()[open],
        to = starts()[close] + all[close].length;
      // with nothing kept, a line break goes too, as resolve's lines do
      if (!kept.length) {
        if (close + 1 < all.length) to++;
        else if (open > 0) from--;
      }
      const lines = kept.join("\n");
      el.focus();
      el.setSelectionRange(from, to);
      // execCommand keeps native undo
      if (!document.execCommand("insertText", false, lines)) {
        el.setRangeText(lines, from, to, "end");
        setText(el.value);
      }
    };

  // an error stops its form being submitted, as a change left to resolve does; a warning or an
  // info doesn't
  const invalid = createMemo(() => {
    const changes = conflicts().length,
      errors = props.errors?.length ?? 0;
    return changes ? words.resolveFirst(changes) : errors ? words.fixFirst(errors) : "";
  });

  // keeps one side of a change: the lines under its marker, by their numbers, from 0
  const Keep = (keeping: {
    label: string;
    line: number;
    side: [number, number];
    onClick: () => void;
  }) => {
    const [from, to] = keeping.side;
    return (
      <button
        type="button"
        aria-label={words.keepSide(keeping.label, from + 1, to + 1)}
        onClick={keeping.onClick}
        style={{
          top: `calc(var(--spacing) * 6 * ${keeping.line})`,
          left: `${text().split("\n")[keeping.line].length + 1}ch`,
        }}
        class={[
          "absolute flex items-center h-6 pointer-events-auto cursor-pointer",
          // its offset's ch is the code's, so the label's font is on the label
          "group text-fl-muted hover:text-fl-fg focus-visible:text-fl-fg outline-none",
        ]}
      >
        <span class="flex items-center gap-1 px-1.5 rounded-sm border border-fl-border font-sans text-xs/4 group-hover:bg-fl-hover group-focus-visible:outline-2 outline-fl-accent">
          <Icon>
            <CheckReadIcon />
          </Icon>
          {keeping.label}
        </span>
      </button>
    );
  };

  // only while its tab's shown, as its effects are the textarea's
  const view: Tab["view"] = (within) => {
    const field = fieldOf(within);
    createEffect(
      () => invalid(),
      (message) => $textarea?.setCustomValidity(message),
    );

    createEffect(
      () => [text(), warnings.warnings(), props.lang, props.languages, props.marks] as const,
      ([code, found, lang, languages, marks]) => {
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
                ([warning]) =>
                  el.selectionStart >= warning.start && el.selectionStart <= warning.end,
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
        setText(el.value);
      }
    };

    return (
      <CodeBody
        lineNumbers={props.lineNumbers}
        lines={lines()}
        warnings={warnings}
        copy={within.copy}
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
            {`${text().replace(SPACES, (run) => "·".repeat(run.length))}\n`}
          </pre>
          <textarea
            ref={(el) => ($textarea = el)}
            {...field.control}
            data-code
            aria-describedby={
              [field.control["aria-describedby"], warnings.warnings().length && warnings.hint]
                .filter(Boolean)
                .join(" ") || undefined
            }
            placeholder={props.placeholder}
            disabled={field.disabled}
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            wrap="off"
            value={text()}
            onInput={(event) => setText(event.currentTarget.value)}
            onKeyDown={onKeyDown}
            onKeyUp={(event) => {
              if (event.key !== "Escape") sync(event.currentTarget);
            }}
            onClick={(event) => sync(event.currentTarget, { x: event.clientX, y: event.clientY })}
            onPointerMove={(event) =>
              sync(event.currentTarget, { x: event.clientX, y: event.clientY })
            }
            onPointerLeave={warnings.hideSoon}
            onBlur={warnings.hideSoon}
            class={[
              "relative block m-0 min-w-full min-h-64 field-sizing-content resize-none bg-transparent outline-none",
              mono,
              codePadding(props),
              "text-transparent placeholder:text-fl-subtle caret-fl-fg selection:bg-fl-accent/25 selection:text-transparent",
            ]}
          />
          {/* on each change's markers, a button to keep the side under it, after what's written
              on the marker's line, in the code's own font, so it lines up as it scrolls */}
          <Show when={!field.disabled && whole().length}>
            <div class={["absolute inset-0 pointer-events-none", mono, codePadding(props)]}>
              <div class="relative h-full">
                <For each={whole()}>
                  {(conflict) => (
                    <>
                      <Keep
                        label={words.keepCurrent}
                        line={conflict.open}
                        side={[conflict.open + 1, conflict.split - 1]}
                        onClick={() => keep(conflict, "before")}
                      />
                      <Keep
                        label={words.keepIncoming}
                        line={conflict.split}
                        side={[conflict.split + 1, conflict.close - 1]}
                        onClick={() => keep(conflict, "after")}
                      />
                    </>
                  )}
                </For>
              </div>
            </div>
          </Show>
        </ScrollArea>
      </CodeBody>
    );
  };

  return { text, setText, conflicts, invalid, view };
}

export { createCodeField, type Mark, type Warning };
