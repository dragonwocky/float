import { DoubleAltArrowDownIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-down";
import { DoubleAltArrowUpIcon } from "@solar-icons/solid-v2/linear/double-alt-arrow-up";
import type { JSX } from "@solidjs/web";
import { createEffect, createMemo, createSignal, For, lazy, Loading, omit, Show } from "solid-js";

import { conflictsIn, type Conflict } from "../changes";
import {
  CodeFrame,
  codePadding,
  createWarnings,
  fileOf,
  levelled,
  mono,
  paintCode,
  SPACES,
  type CodeFile,
  type CodeProps,
  type Marked,
  type Warning,
} from "../code";
import { toComark, type RichText } from "../comark";
import type { Mark } from "../highlight";
import { useLocale } from "../locale";
import type { EditorComponent, EditorComponents, EditorProp } from "../rich";
import Button from "./Button";
import Field, { type FieldProps } from "./Field";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

// with TipTap, which is large, so it's only loaded once there's formatted text
const RichField = lazy(() => import("../richfield"));

// text as it's written, e.g. code, or as it's read, in Comark
type EditorMode = "code" | "rich";

// a field for code or formatted text, or both of the same text, on a tab each
export default function Editor(
  props: FieldProps
    & Omit<CodeProps, "files"> & {
      // code if unset; a file's own wins
      mode?: EditorMode;
      // the first is shown, until another's tab is pressed, or filename says which
      files?: (CodeFile & { mode?: EditorMode })[];
      value?: string;
      setValue?: (value: string) => void;
      // in place of value, formatted text as TipTap's JSON; it has no source, so it's only edited rich
      json?: RichText;
      setJson?: (json: RichText) => void;
      // the app's own, for formatted text, by the names they have in it; read once
      components?: EditorComponents;
      // stores an image, and resolves to its address; without it, images are given by address
      upload?: (file: File) => Promise<string>;
      placeholder?: string;
      disabled?: boolean;
      toolbar?: JSX.Element;
      actions?: JSX.Element;
    },
) {
  const words = useLocale(),
    // kept here too, for what the caller doesn't keep
    [own, setOwn] = createSignal(""),
    [ownJson, setOwnJson] = createSignal<RichText>(),
    [ownName, setOwnName] = createSignal<string>(),
    isJson = () => props.value === undefined && !!(props.json || props.setJson),
    json = () => props.json ?? ownJson(),
    text = () => props.value ?? own(),
    setText = (to: string) => {
      setOwn(to);
      props.setValue?.(to);
    },
    filename = () => props.filename ?? ownName() ?? props.files?.[0]?.name,
    file = () => fileOf(props.files, filename());
  let $pre: HTMLPreElement | undefined,
    $textarea: HTMLTextAreaElement | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  // changes left between conflict markers, e.g. from withConflicts, which it can't be saved with
  const conflicts = createMemo(() => conflictsIn(text())),
    // which are resolved as code, whatever the file shows
    content = createMemo(
      () =>
        !conflicts().length
        && (!!file()?.content || isJson() || (file()?.mode ?? props.mode) === "rich"),
    ),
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
    resolving = () => !props.disabled && !!current(),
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
  createEffect(
    () => [invalid(), content()] as const,
    ([message]) => $textarea?.setCustomValidity(message),
  );

  createEffect(
    () =>
      [text(), warnings.warnings(), props.lang, props.languages, props.marks, content()] as const,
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
      setText(el.value);
    }
  };

  return (
    <Field {...props}>
      {(control) => (
        <>
          <CodeFrame
            {...omit(props, "class")}
            code={isJson() ? toComark(json() ?? { type: "doc" }) : text()}
            field={props}
            filename={filename()}
            setFilename={(name) => {
              setOwnName(name);
              props.setFilename?.(name);
            }}
            content={
              content()
                ? (file()?.content
                  ?? (() => (
                    // about as tall as it'll be
                    <Loading fallback={<div class="min-h-75" />}>
                      <RichField
                        label={props.label}
                        control={control}
                        text={isJson() ? undefined : text()}
                        setText={setText}
                        json={isJson() ? json() : undefined}
                        setJson={(to) => {
                          setOwnJson(to);
                          props.setJson?.(to);
                        }}
                        components={props.components}
                        upload={props.upload}
                        placeholder={props.placeholder}
                        disabled={props.disabled}
                      />
                    </Loading>
                  )))
                : undefined
            }
            lines={lines()}
            warnings={warnings}
            // only when there is one, as it adds a row above
            toolbar={
              resolving() || props.toolbar ? (
                <>
                  <Show when={resolving()}>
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
              ) : undefined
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
                {`${text().replace(SPACES, (run) => "·".repeat(run.length))}\n`}
              </pre>
              <textarea
                ref={(el) => ($textarea = el)}
                {...control}
                data-code
                aria-describedby={
                  [control["aria-describedby"], warnings.warnings().length && warnings.hint]
                    .filter(Boolean)
                    .join(" ") || undefined
                }
                placeholder={props.placeholder}
                disabled={props.disabled}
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
          </CodeFrame>
          {/* the code's errors stop its form while its file shows something else too */}
          <Show when={content() && invalid()}>
            {(message) => <Invalid label={props.label} message={message()} />}
          </Show>
        </>
      )}
    </Field>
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

export {
  type EditorComponent,
  type EditorComponents,
  type EditorMode,
  type EditorProp,
  type Mark,
  type Warning,
};
