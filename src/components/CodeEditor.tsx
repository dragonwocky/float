import { DoubleAltArrowDownIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-down";
import { DoubleAltArrowUpIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-up";
import { createEffect, createMemo, createSignal, For, Show } from "solid-js";

import { conflictsIn, type Conflict } from "../changes";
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
import type { Mark } from "../highlight";
import { useLocale } from "../locale";
import Button from "./Button";
import { asChild, type EditorField, type EditorTabProps } from "./Editor";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

type CodeFieldProps = Omit<CodeProps, "filename" | "setFilename" | "files" | "class"> & {
  value?: string;
  setValue?: (value: string) => void;
  placeholder?: string;
};

// text as it's written, in an Editor, highlighted as it's typed
export default function CodeEditor(props: EditorTabProps & CodeFieldProps) {
  const code = createCodeField(props);
  return asChild({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    text: code.text,
    invalid: code.invalid,
    toolbar: code.toolbar,
    view: code.view,
  });
}

// its value, what's wrong with it, and how it's drawn; kept while another tab's shown. a RichEditor
// has one too, for changes left to resolve
function createCodeField(props: CodeFieldProps) {
  const words = useLocale(),
    // kept here too, for what the caller doesn't keep
    [own, setOwn] = createSignal(""),
    text = () => props.value ?? own(),
    setText = (to: string) => {
      if (props.value === undefined) setOwn(to);
      props.setValue?.(to);
    };
  let $pre: HTMLPreElement | undefined,
    $textarea: HTMLTextAreaElement | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  // changes left between conflict markers, e.g. from withConflicts, which it can't be saved with
  const conflicts = createMemo(() => conflictsIn(text())),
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
    // the change the caret's in, else the first that can be resolved by a side
    [caret, setCaret] = createSignal(0),
    current = createMemo((): Conflict | undefined => {
      const whole = conflicts().filter((c) => c.open >= 0 && c.split >= 0 && c.close >= 0),
        line = starts().findLastIndex((start) => start <= caret());
      return whole.find((c) => c.open <= line && line <= c.close) ?? whole[0];
    }),
    resolvable = createMemo(() => !!current()),
    keep = (side: "before" | "after") => {
      const conflict = current(),
        el = $textarea;
      if (!conflict || !el) return;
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
      setCaret(from);
    };

  // an error stops its form being submitted, as a change left to resolve does; a warning or an
  // info doesn't
  const invalid = createMemo(() => {
    const changes = conflicts().length,
      errors = props.errors?.length ?? 0;
    return changes ? words.resolveFirst(changes) : errors ? words.fixFirst(errors) : "";
  });

  const toolbar = (disabled?: boolean) =>
    !disabled && resolvable() ? (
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
    ) : undefined;

  // only while its tab's shown, as its effects are the textarea's
  const view = (field: EditorField) => {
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
        copy={field.copy}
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
            onInput={(event) => {
              setText(event.currentTarget.value);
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
              "text-transparent placeholder:text-fl-subtle caret-fl-fg selection:bg-fl-accent/25 selection:text-transparent",
            ]}
          />
        </ScrollArea>
      </CodeBody>
    );
  };

  return { text, setText, conflicts, invalid, toolbar, view };
}

export { createCodeField, type Mark, type Warning };
