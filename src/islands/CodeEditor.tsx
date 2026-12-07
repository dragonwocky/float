import type { ShjLanguages } from "rangi";
import { createEffect, createMemo, createSignal, createUniqueId, For, Show } from "solid-js";

import { numbers, paint, type Mark } from "../highlight";
import { surfaceClass } from "../styles";
import type { Class } from "../types";

// shown as dots: indentation, trailing spaces and runs, not single spaces between words
const SPACES = /^ +| {2,}| +$/gm,
  // the textarea's and the copy's, alike: ligatures off, which the textarea would inherit, and
  // a bigger size on phones
  mono =
    "font-mono text-sm pointer-coarse:text-base leading-6 whitespace-pre [font-feature-settings:normal]",
  layer = `m-0 py-4 pl-2 pr-4 ${mono}`;

// a stretch of the value to underline and explain; detail marks code with backticks
type Warning = { start: number; end: number; title: string; detail: string };

export default function CodeEditor(props: {
  label: string;
  value: string;
  setValue: (value: string) => void;
  // any language rangi knows, e.g. "yaml"; none leaves it plain
  lang?: string;
  // grammars of your own, by name
  languages?: ShjLanguages;
  // coloured over the language's tokens, e.g. variables found by the caller
  marks?: (code: string) => Mark[];
  // found by the caller, which knows what the code is for
  warnings?: Warning[];
  // shown above the code, inside its border
  filename?: string;
  // with files, each is a tab there, filename the one shown, e.g. a compose file and its Caddyfile
  files?: string[];
  setFilename?: (filename: string) => void;
  class?: Class;
}) {
  let $pre: HTMLPreElement | undefined,
    $gutter: HTMLDivElement | undefined,
    $popover: HTMLDivElement | undefined,
    // each warning's range in the copy, for finding the one under the pointer
    warningRanges: [Warning, Range][] = [],
    hiding: ReturnType<typeof setTimeout> | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  const hint = createUniqueId(),
    lines = createMemo(() => props.value.split("\n").length),
    // dropped if out of range, e.g. found against an older value
    warnings = createMemo(() =>
      (props.warnings ?? []).filter((warning) => warning.end <= props.value.length),
    ),
    // one line per distinct warning, e.g. the same one in two places
    titles = createMemo(() => [...new Set(warnings().map((warning) => warning.title))]),
    [shown, setShown] = createSignal<Warning>();

  createEffect(
    () => [props.value, warnings(), props.lang, props.languages, props.marks] as const,
    ([code, found, lang, languages, marks]) => {
      const node = $pre?.firstChild;
      if (!(node instanceof Text)) return;
      const painted = paint(node, code, {
        lang,
        languages,
        marks: [
          // first, so their ranges are found by index
          ...found.map((warning) => ({ ...warning, type: "warning" as const, priority: 2 })),
          ...(marks?.(code) ?? []),
          ...[...code.matchAll(SPACES)].map((match) => ({
            start: match.index,
            end: match.index + match[0].length,
            type: "space" as const,
            priority: 3,
          })),
        ],
      });
      warningRanges = found.map((warning, i) => [warning, painted.ranges[i]]);
      return painted.clear;
    },
  );

  // the popover sits under the warning's text, or above it near the bottom of the viewport
  const show = ([warning, range]: [Warning, Range]) => {
      clearTimeout(hiding);
      if (!$popover) return;
      setShown(warning);
      const rect = range.getBoundingClientRect(),
        above = rect.bottom + 160 > innerHeight;
      Object.assign($popover.style, {
        left: `${Math.max(8, Math.min(rect.left, innerWidth - 328))}px`,
        top: above ? "auto" : `${rect.bottom + 6}px`,
        bottom: above ? `${innerHeight - rect.top + 6}px` : "auto",
      });
      if (!$popover.matches(":popover-open")) $popover.showPopover();
    },
    hide = () => {
      clearTimeout(hiding);
      setShown(undefined);
      if ($popover?.matches(":popover-open")) $popover.hidePopover();
    },
    // a moment's grace, so the pointer can cross the gap onto the popover
    hideSoon = () => {
      clearTimeout(hiding);
      hiding = setTimeout(hide, 150);
    },
    underPointer = (x: number, y: number) =>
      warningRanges.find(([, range]) =>
        [...range.getClientRects()].some(
          (box) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
        ),
      ),
    // keyboard users get the popover by moving the caret into the warning
    underCaret = (el: HTMLTextAreaElement) =>
      document.activeElement === el
        ? warningRanges.find(
            ([warning]) => el.selectionStart >= warning.start && el.selectionStart <= warning.end,
          )
        : undefined,
    sync = (el: HTMLTextAreaElement, pointer?: { x: number; y: number }) => {
      const found = (pointer && underPointer(pointer.x, pointer.y)) ?? underCaret(el);
      if (found) show(found);
      else if (shown()) hideSoon();
    };

  const onKeyDown = (event: KeyboardEvent & { currentTarget: HTMLTextAreaElement }) => {
    if (event.key === "Escape") {
      hide();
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
    // its layers share line boxes, so none is trimmed
    <div data-untrimmed class={props.class}>
      <div
        class={[
          "rounded-lg border border-sp-border bg-sp-raised text-sp-fg",
          // the code's, not the file tabs', which have their own
          "has-[textarea:focus]:outline-2 -outline-offset-1 outline-sp-accent",
        ]}
      >
        <Show
          when={props.files}
          fallback={
            <Show when={props.filename}>
              <p class="px-3 py-2.5 border-b border-sp-border font-mono text-xs text-sp-muted">
                {props.filename}
              </p>
            </Show>
          }
        >
          {(files) => (
            // as tall as the filename alone, its text in the same place
            <div class="flex gap-1 px-1.5 py-1 border-b border-sp-border">
              <For each={files()}>
                {(file) => (
                  <button
                    type="button"
                    aria-pressed={file === props.filename ? "true" : "false"}
                    onClick={() => props.setFilename?.(file)}
                    class={[
                      "px-1.5 py-1.5 rounded-md font-mono text-xs cursor-pointer",
                      file === props.filename
                        ? "text-sp-fg bg-sp-selected"
                        : "text-sp-muted hover:text-sp-fg hover:bg-sp-hover",
                    ]}
                  >
                    {file}
                  </button>
                )}
              </For>
            </div>
          )}
        </Show>
        <div class="flex">
          {/* sized in ch of its own font; the absolute inner adds no height */}
          <div
            aria-hidden="true"
            class={["relative shrink-0 select-none", mono]}
            style={{ width: `calc(${String(lines()).length}ch + var(--spacing) * 6)` }}
          >
            <div
              ref={(el) => ($gutter = el)}
              class="absolute inset-0 overflow-hidden pt-4 pb-10 pl-3 pr-2 text-right"
              style={{ color: numbers }}
            >
              {Array.from({ length: lines() }, (_, i) => i + 1).join("\n")}
            </div>
          </div>
          <div class="relative grow min-w-0">
            {/* the coloured copy the transparent textarea is typed over */}
            <pre
              ref={(el) => ($pre = el)}
              aria-hidden="true"
              class={[
                layer,
                // room to scroll as far as the textarea, whose scrollbars take space
                "absolute inset-0 pr-10 pb-10 overflow-hidden pointer-events-none",
              ]}
            >
              {/* a trailing newline only shows as a line with something after it */}
              {`${props.value.replace(SPACES, (run) => "·".repeat(run.length))}\n`}
            </pre>
            <textarea
              aria-label={props.label}
              aria-describedby={warnings().length ? hint : undefined}
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              wrap="off"
              value={props.value}
              onInput={(event) => props.setValue(event.currentTarget.value)}
              onKeyDown={onKeyDown}
              onKeyUp={(event) => event.key !== "Escape" && sync(event.currentTarget)}
              onClick={(event) => sync(event.currentTarget, { x: event.clientX, y: event.clientY })}
              onPointerMove={(event) =>
                sync(event.currentTarget, { x: event.clientX, y: event.clientY })
              }
              onPointerLeave={hideSoon}
              onBlur={hideSoon}
              onScroll={(event) => {
                hide();
                if (!$pre) return;
                $pre.scrollTop = event.currentTarget.scrollTop;
                $pre.scrollLeft = event.currentTarget.scrollLeft;
                if ($gutter) $gutter.scrollTop = event.currentTarget.scrollTop;
              }}
              class={[
                layer,
                "relative block w-full min-h-64 field-sizing-content resize-none bg-transparent outline-none",
                "text-transparent caret-sp-fg selection:bg-sp-accent/25 selection:text-transparent",
              ]}
            />
          </div>
        </div>
      </div>
      <div
        ref={(el) => ($popover = el)}
        popover="hint"
        role="tooltip"
        onPointerEnter={() => clearTimeout(hiding)}
        onPointerLeave={hideSoon}
        class={[
          surfaceClass({ overlay: true }),
          "inset-auto m-0 w-max max-w-xs open:animate-fade-in px-3 py-2 text-xs text-sp-fg",
        ]}
      >
        <Show when={shown()}>
          {(warning) => (
            <>
              <p class="font-medium text-sp-danger">{warning().title}</p>
              <p class="mt-1 text-sp-muted">
                <For
                  each={warning()
                    .detail.split("`")
                    .map((part, i) => ({ part, code: i % 2 === 1 }))}
                >
                  {(piece) =>
                    piece.code ? (
                      <code class="font-mono whitespace-nowrap text-sp-fg">{piece.part}</code>
                    ) : (
                      piece.part
                    )
                  }
                </For>
              </p>
            </>
          )}
        </Show>
      </div>
      <Show when={titles().length}>
        <ul id={hint} class="mt-1.5 text-xs text-sp-danger">
          <For each={titles()}>{(title) => <li>{title}</li>}</For>
        </ul>
      </Show>
    </div>
  );
}

export { type Warning };
