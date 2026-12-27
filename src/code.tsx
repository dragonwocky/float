import type { JSX } from "@solidjs/web";
import type { ShjLanguages } from "rangi";
import { createMemo, createSignal, createUniqueId, For, Show } from "solid-js";

import { numbers, paint, type Mark } from "./highlight";
import { StatusIcon, statusLine } from "./status";
import { surfaceClass } from "./styles";

// what Code and CodeEditor share: their gutter, warnings and dots

// shown as dots: indentation, trailing spaces and runs, not single spaces between words
const SPACES = /^ +| {2,}| +$/gm,
  // ligatures off, which a textarea would inherit
  mono = "font-mono text-sm leading-6 whitespace-pre [font-feature-settings:normal]";

// a stretch of the code to underline and explain; detail marks code with backticks
type Warning = {
  /** Where it starts, as an offset into the code. */
  start: number;
  /** Where it ends, as an offset into the code. */
  end: number;
  /** What's wrong, in a line. */
  title: string;
  /** Why, and what to do about it; backticks mark code. */
  detail: string;
};
// any of them, as they're shown together: errors in red, warnings in yellow, infos in blue
type Level = "error" | "warning" | "info";
type Marked = Warning & { level: Level };
const tones: Record<Level, string> = {
  error: "text-fl-danger",
  warning: "text-fl-warning",
  info: "text-fl-info",
};

// the props both take, other than the code itself
type CodeProps = {
  /** Any language rangi knows, e.g. `"tsx"`, `"yaml"` or `"sh"`. None leaves it plain. */
  lang?: string;
  /** Grammars of your own, by name, for `lang`. */
  languages?: ShjLanguages;
  /**
   * Stretches to colour as a token type over the language's, e.g. variables: `{ start, end, type,
   * priority? }`.
   */
  marks?: (code: string) => Mark[];
  /**
   * `{ start, end, title, detail }`, where detail marks code with backticks: underlined and listed
   * in red.
   */
  errors?: Warning[];
  /** The same shape, for what's allowed but probably wrong: in yellow. */
  warnings?: Warning[];
  /** The same shape, for advice: in blue. */
  infos?: Warning[];
  /**
   * A gutter of line numbers beside the code, which stays put as it scrolls.
   * @default true
   */
  lineNumbers?: boolean;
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
          "inset-auto m-0 w-max max-w-xs overflow-visible open:animate-fade-in px-3 py-2 font-sans text-xs text-fl-fg",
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
          <For each={titles()}>
            {(one) => (
              <li class={[statusLine, tones[one.level]]}>
                <StatusIcon tone={one.level === "error" ? "danger" : one.level} />
                <span>{one.line}</span>
              </li>
            )}
          </For>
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

// the code's padding, beside the gutter or the border, as much at the end as the start
const codePadding = (props: Pick<CodeProps, "lineNumbers">) => {
  const gutter = props.lineNumbers ?? true;
  return ["py-3", gutter ? "pl-2" : "pl-3", gutter ? "pr-2" : "pr-3"];
};

export {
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
};
