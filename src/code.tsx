import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { GitDiffIcon } from "@solar-icons/solid-v2/bold/git-diff";
import type { JSX } from "@solidjs/web";
import type { ShjLanguages } from "rangi";
import { createMemo, createSignal, createUniqueId, For, Show, useContext } from "solid-js";

import Button from "./components/Button";
import Icon from "./components/Icon";
import InCode from "./components/InCode";
import ScrollArea from "./components/ScrollArea";
import { numbers, paint, type Mark } from "./highlight";
import { useLocale } from "./locale";
import { bleedClass, surfaceClass, tableClass } from "./styles";
import type { Class } from "./types";

// what Code and CodeEditor share: their gutter, warnings and dots, and the frame that Editor has too

// shown as dots: indentation, trailing spaces and runs, not single spaces between words
const SPACES = /^ +| {2,}| +$/gm,
  // ligatures off, which a textarea would inherit
  mono = "font-mono text-sm leading-6 whitespace-pre [font-feature-settings:normal]";

// a stretch of the code to underline and explain; detail marks code with backticks
type Warning = { start: number; end: number; title: string; detail: string };
// any of them, as they're shown together: errors in red, warnings in yellow, infos in blue
type Level = "error" | "warning" | "info";
type Marked = Warning & { level: Level };
const tones: Record<Level, string> = {
  error: "text-fl-danger",
  warning: "text-fl-warning",
  info: "text-fl-info",
};

type CodeFile = { name: string; icon?: JSX.Element; content?: () => JSX.Element };

// the props both take, other than the code itself
type CodeProps = {
  // any language rangi knows, e.g. "tsx"; none leaves it plain
  lang?: string;
  // grammars of your own, by name
  languages?: ShjLanguages;
  // coloured over the language's tokens, e.g. variables found by the caller
  marks?: (code: string) => Mark[];
  // found by the caller, which knows what the code is for. in a CodeEditor, an error stops its
  // form being submitted; a warning or an info doesn't
  errors?: Warning[];
  warnings?: Warning[];
  infos?: Warning[];
  // a gutter of line numbers, on unless false
  lineNumbers?: boolean;
  // shown above the code, inside its border
  filename?: string;
  // with files, each is a tab there, filename the one shown, e.g. a compose file and its Caddyfile;
  // an icon before its name, e.g. its tool's logo
  // given content, a tab shows that in place of the code, e.g. a Comark of the same text
  files?: CodeFile[];
  setFilename?: (filename: string) => void;
  class?: Class;
};

// colours a text node's tokens, then its warnings, marks and, if dotted, its runs of spaces;
// returns each warning's range, and a function that removes them all
const paintCode = (
  node: Text,
  code: string,
  opt: Pick<CodeProps, "lang" | "languages" | "marks"> & { warnings: Marked[]; dots: boolean },
) => {
  const painted = paint(node, code, {
    lang: opt.lang,
    languages: opt.languages,
    marks: [
      // first, so their ranges are found by index
      ...opt.warnings.map((warning) => ({
        ...warning,
        type: warning.level,
        priority: 2,
      })),
      ...(opt.marks?.(code) ?? []),
      ...(opt.dots
        ? [...code.matchAll(SPACES)].map((match) => ({
            start: match.index,
            end: match.index + match[0].length,
            type: "space" as const,
            priority: 3,
          }))
        : []),
    ],
  });
  return {
    ranges: opt.warnings.map((warning, i): [Marked, Range] => [warning, painted.ranges[i]]),
    clear: painted.clear,
  };
};

// the props' errors, warnings and infos, in that order
const levelled = (props: Pick<CodeProps, "errors" | "warnings" | "infos">): Marked[] => [
  ...(props.errors ?? []).map((one) => ({ ...one, level: "error" as const })),
  ...(props.warnings ?? []).map((one) => ({ ...one, level: "warning" as const })),
  ...(props.infos ?? []).map((one) => ({ ...one, level: "info" as const })),
];

// a warning's popover, opened under the pointer or caret, and the list of them under the code
function createWarnings(code: () => string, given: () => Marked[] | undefined) {
  let $popover: HTMLDivElement | undefined,
    hiding: ReturnType<typeof setTimeout> | undefined,
    // each warning's range in the code, for finding the one under the pointer
    ranges: [Marked, Range][] = [];
  const hint = createUniqueId(),
    // dropped if out of range, e.g. found against an older value
    warnings = createMemo(() => (given() ?? []).filter((warning) => warning.end <= code().length)),
    // one line per distinct warning, e.g. the same one in two places; a sentence, so it ends in a
    // full stop, as the title doesn't
    titles = createMemo(() =>
      [...new Map(warnings().map((one) => [`${one.level} ${one.title}`, one])).values()].map(
        ({ title, level }) => ({ line: /[.!?]$/.test(title) ? title : `${title}.`, level }),
      ),
    ),
    [shown, setShown] = createSignal<Marked>();

  // the popover sits under the warning's text, or above it near the bottom of the viewport
  const show = ([warning, range]: [Marked, Range]) => {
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
      ranges.find(([, range]) =>
        [...range.getClientRects()].some(
          (box) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
        ),
      ),
    // shows the warning found, or hides the one shown
    sync = (found: [Marked, Range] | undefined) => {
      if (found) show(found);
      else if (shown()) hideSoon();
    };

  const view = () => (
    <>
      <div
        ref={(el) => ($popover = el)}
        popover="hint"
        role="tooltip"
        onPointerEnter={() => clearTimeout(hiding)}
        onPointerLeave={hideSoon}
        class={[
          surfaceClass({ overlay: true }),
          "inset-auto m-0 w-max max-w-xs overflow-visible open:animate-fade-in px-3 py-2 text-xs text-fl-fg",
        ]}
      >
        <Show when={shown()}>
          {(warning) => (
            <>
              <p class={["font-medium", tones[warning().level]]}>{warning().title}</p>
              <p class="mt-1 text-fl-muted">
                <For
                  each={warning()
                    .detail.split("`")
                    .map((part, i) => ({ part, code: i % 2 === 1 }))}
                >
                  {(piece) =>
                    piece.code ? (
                      <code class="font-mono whitespace-nowrap text-fl-fg">{piece.part}</code>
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
        <ul id={hint} class="px-3 pb-3 text-xs">
          <For each={titles()}>{(one) => <li class={tones[one.level]}>{one.line}</li>}</For>
        </ul>
      </Show>
    </>
  );

  return {
    hint,
    warnings,
    ranges: () => ranges,
    setRanges: (to: [Marked, Range][]) => (ranges = to),
    underPointer,
    sync,
    hide,
    hideSoon,
    view,
  };
}

// the border, and the filename or tabs with a copy button above what's in it
function Frame(props: {
  // each a tab, filename the one shown
  files?: CodeFile[];
  filename?: string;
  setFilename?: (filename: string) => void;
  // what's copied; nothing to copy, nor a button for it, if unset
  copyText?: string;
  // when it's a field's, as an Editor's is
  field?: { error?: string; disabled?: boolean };
  comparing?: boolean;
  onCompare?: () => void;
  toolbar?: JSX.Element;
  actions?: JSX.Element;
  class?: Class;
  // given the copy button to draw beside its first line, when there's no row above for it
  children: (copy: () => JSX.Element) => JSX.Element;
}) {
  const words = useLocale(),
    // in an Editor's, e.g. a Code in an EditorView, it's drawn without its own
    framed = useContext(InCode);
  // whether copying worked, until it's shown long enough to read
  const [copied, setCopied] = createSignal<boolean>();
  let resetting: ReturnType<typeof setTimeout> | undefined;
  const header = () => !!(props.files || props.filename || props.onCompare || props.toolbar),
    copy = () => (
      <Button
        size="small"
        label={
          copied() === undefined
            ? props.comparing
              ? words.copyDiff
              : words.copy
            : copied()
              ? words.copied
              : words.copyFailed
        }
        onClick={async () => {
          // refused without permission, or outside https
          const done = await navigator.clipboard.writeText(props.copyText ?? "").then(
            () => true,
            () => false,
          );
          setCopied(done);
          clearTimeout(resetting);
          resetting = setTimeout(() => setCopied(undefined), 2000);
        }}
      >
        <Icon>
          <Show when={copied()} fallback={<CopyIcon />}>
            <CheckIcon />
          </Show>
        </Icon>
      </Button>
    ),
    hasCopy = () => props.copyText !== undefined;
  return (
    // the code's lines share line boxes with its background, so none is trimmed
    <div data-untrimmed class={props.class}>
      <div
        data-bone={props.field && ""}
        class={[
          "relative text-fl-fg",
          framed
            ? "rounded-b-[inherit]"
            : [
                // drawn as a table is, so it runs to a modal form's edges
                surfaceClass({ table: true }),
                bleedClass,
                // the code's focus outlines the card, not its file tabs' or copy button's
                "has-[[data-code]:focus-visible]:outline-2 -outline-offset-1",
              ],
          props.field?.error ? "border-fl-danger! outline-fl-danger" : "outline-fl-accent",
          props.field?.disabled && "opacity-50",
        ]}
      >
        {/* the copy button: in the filename's row, or beside the code without one */}
        <Show when={header()}>
          {/* the filename's text where a tab's is, so the row's as tall either way */}
          <div
            class={[
              "flex items-center justify-between gap-2 py-1 pr-2 rounded-t-[inherit]",
              tableClass.header,
              props.files ? "pl-1.5" : "pl-3",
            ]}
          >
            <Show
              when={props.files}
              fallback={<p class="truncate font-mono text-xs text-fl-muted">{props.filename}</p>}
            >
              {(files) => (
                <ScrollArea orientation="horizontal" class="min-w-0" content="flex gap-1">
                  <For each={files()}>
                    {(file) => (
                      <button
                        type="button"
                        aria-pressed={file.name === props.filename ? "true" : "false"}
                        onClick={() => props.setFilename?.(file.name)}
                        class={[
                          "shrink-0 flex items-center gap-1.5 px-1.5 py-1.5 rounded-md font-mono text-xs cursor-pointer",
                          file.name === props.filename
                            ? "text-fl-fg bg-fl-selected"
                            : "text-fl-muted hover:text-fl-fg hover:bg-fl-hover",
                        ]}
                      >
                        <Show when={file.icon}>
                          <Icon>{file.icon}</Icon>
                        </Show>
                        {file.name}
                      </button>
                    )}
                  </For>
                </ScrollArea>
              )}
            </Show>
            <div role="group" aria-label={words.codeActions} class="flex items-center gap-1">
              {props.toolbar}
              <Show when={props.onCompare}>
                <Button
                  size="small"
                  label={props.comparing ? words.hideDiff : words.showDiff}
                  pressed={props.comparing}
                  onClick={props.onCompare}
                >
                  <Icon>
                    <GitDiffIcon />
                  </Icon>
                </Button>
              </Show>
              <Show when={hasCopy()}>{copy()}</Show>
            </div>
          </div>
        </Show>
        {props.children(() => (
          <Show when={!header() && hasCopy()}>{copy()}</Show>
        ))}
        {props.actions && (
          <div
            class={[
              "p-3 flex justify-end gap-2 border-t rounded-b-(--fl-inner)",
              "bg-fl-surface border-fl-border",
            ]}
          >
            {props.actions}
          </div>
        )}
        <span aria-live="polite" class="sr-only">
          {copied() === undefined ? "" : copied() ? words.copied : words.copyFailed}
        </span>
      </div>
    </div>
  );
}

// code, beside its gutter, with its warnings listed under it
function CodeBody(props: {
  lines: number;
  // each line's number, when they aren't 1 to lines, e.g. a diff's
  numbers?: number[];
  lineNumbers?: boolean;
  warnings: ReturnType<typeof createWarnings>;
  comparing?: boolean;
  copy: () => JSX.Element;
  children: JSX.Element;
}) {
  return (
    <>
      <div class="flex rounded-[inherit]">
        <Show when={props.lineNumbers ?? true}>
          {/* sized in ch of its own font; the absolute inner adds no height */}
          <div
            aria-hidden="true"
            class={["relative shrink-0 select-none", mono]}
            style={{ width: `calc(${String(props.lines).length}ch + var(--spacing) * 6)` }}
          >
            <div
              class="absolute inset-0 overflow-clip pt-3 pb-3 pl-3 pr-2 text-right"
              style={{ color: numbers }}
            >
              {(props.numbers ?? Array.from({ length: props.lines }, (_, i) => i + 1)).join("\n")}
            </div>
          </div>
        </Show>
        <div class="relative grow min-w-0 rounded-[inherit]">{props.children}</div>
        {/* its own column, so long lines scroll short of it rather than under it */}
        <div class="shrink-0 pt-3 px-2 not-has-[button]:hidden">
          {/* centred on the first line, as tall as the code's */}
          <div class="flex items-center h-lh leading-6">{props.copy()}</div>
        </div>
      </div>
      {/* in its frame, so they're inside its outline and clear of a form's actions below */}
      <Show when={!props.comparing}>{props.warnings.view()}</Show>
    </>
  );
}

// the file whose tab is shown
const fileOf = (files: CodeFile[] | undefined, filename: string | undefined) =>
  files?.find((file) => file.name === filename);

// the code's padding, beside the gutter or the border, as much at the end as the start
const codePadding = (props: Pick<CodeProps, "lineNumbers">) => {
  const gutter = props.lineNumbers ?? true;
  return ["py-3", gutter ? "pl-2" : "pl-3", gutter ? "pr-2" : "pr-3"];
};

export {
  CodeBody,
  codePadding,
  createWarnings,
  fileOf,
  Frame,
  levelled,
  mono,
  paintCode,
  SPACES,
  type CodeFile,
  type CodeProps,
  type Marked,
  type Warning,
};
