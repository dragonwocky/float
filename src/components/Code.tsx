import { createEffect, createMemo, createSignal, For, onCleanup, Show } from "solid-js";

import {
  CodeFrame,
  codePadding,
  createWarnings,
  mono,
  paintCode,
  SPACES,
  type CodeProps,
} from "../code";
import { dots, type Mark } from "../highlight";

type DiffLine = {
  sign: " " | "+" | "-";
  text: string;
  source: "before" | "after";
  index: number;
};

// each line kept, removed or added, by the longest run of lines both share; undefined when too
// much changed to compare
const diff = (before: string, after: string): DiffLine[] | undefined => {
  const a = before.split("\n"),
    b = after.split("\n");
  // the lines before and after the change are the same, so only those between are compared
  let start = 0,
    end = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  while (
    end < a.length - start
    && end < b.length - start
    && a[a.length - 1 - end] === b[b.length - 1 - end]
  )
    end++;
  const kept = (from: number, to: number) =>
      b
        .slice(from, to)
        .map((text, i): DiffLine => ({ sign: " ", text, source: "after", index: from + i })),
    // shortcut: compares every pair of changed lines, so changes past ~500 lines a side aren't shown; use Myers' diff if they matter
    rows = a.length - start - end,
    columns = b.length - start - end;
  if (rows * columns > 250_000) return undefined;
  const common = Array.from({ length: rows + 1 }, () =>
    Array.from({ length: columns + 1 }, () => 0),
  );
  for (let i = rows - 1; i >= 0; i--) {
    for (let j = columns - 1; j >= 0; j--) {
      common[i][j] =
        a[start + i] === b[start + j]
          ? common[i + 1][j + 1] + 1
          : Math.max(common[i + 1][j], common[i][j + 1]);
    }
  }
  const lines: DiffLine[] = kept(0, start),
    removed = (i: number): DiffLine => ({
      sign: "-",
      text: a[start + i],
      source: "before",
      index: start + i,
    }),
    added = (j: number): DiffLine => ({
      sign: "+",
      text: b[start + j],
      source: "after",
      index: start + j,
    });
  let i = 0,
    j = 0;
  while (i < rows && j < columns) {
    if (a[start + i] === b[start + j]) {
      lines.push(...kept(start + j, start + j + 1));
      i++;
      j++;
    } else if (common[i + 1][j] >= common[i][j + 1]) lines.push(removed(i++));
    else lines.push(added(j++));
  }
  while (i < rows) lines.push(removed(i++));
  while (j < columns) lines.push(added(j++));
  return [...lines, ...kept(b.length - end, b.length)];
};

console.assert(
  diff("a\nb\nc\nd", "a\nx\nc\nd")!
    .map((line) => `${line.sign}${line.text}${line.index}`)
    .join() === " a0,-b1,+x1, c2, d3",
  "keeps the same lines, by their place in the new code",
);

function DiffLineView(props: {
  line: DiffLine;
  lang?: CodeProps["lang"];
  languages?: CodeProps["languages"];
  marks: Mark[];
}) {
  let $code: HTMLElement | undefined;
  createEffect(
    () => [props.line.text, props.lang, props.languages, props.marks] as const,
    ([code, lang, languages, marks]) => {
      const node = $code?.firstChild;
      if (!(node instanceof Text)) return;
      const painted = paintCode(node, code, {
        lang,
        languages,
        marks: () => marks,
        warnings: [],
        dots: false,
      });
      onCleanup(painted.clear);
    },
  );
  return (
    <div
      class={[
        "relative min-h-6 whitespace-pre",
        props.line.sign === "+"
          ? "bg-fl-success/10 text-fl-success"
          : props.line.sign === "-"
            ? "bg-fl-danger/10 text-fl-danger"
            : "text-fl-fg",
      ]}
    >
      <span aria-hidden="true" class="absolute -left-2 w-2 select-none text-center">
        {props.line.sign}
      </span>
      <code ref={(el) => ($code = el)}>{props.line.text || " "}</code>
    </div>
  );
}

// the code blanked, but for dots on its runs of spaces; tabs and newlines kept, to line up
const underlay = (code: string) => {
  const out = [...code.replace(/[^\n\t]/g, " ")];
  for (const match of code.matchAll(SPACES))
    out.fill("·", match.index, match.index + match[0].length);
  return out.join("");
};
console.assert(underlay("a  b\n  c ") === " ·· \n·· ·", "dots only on runs of spaces");

// a block of code, highlighted, with a button to copy it
export default function Code(
  props: CodeProps & {
    code: string;
    // when given, a button toggles an inline diff against this earlier version
    previous?: string;
    // show an otherwise invisible empty line after a trailing newline
    showTrailingNewline?: boolean;
    // indentation and runs of spaces shown as dots, off unless true
    renderSpaces?: boolean;
  },
) {
  let $code: HTMLElement | undefined;
  const [comparing, setComparing] = createSignal(false),
    trailingNewline = () => !!props.showTrailingNewline && props.code.endsWith("\n"),
    warnings = createWarnings(
      () => props.code,
      () => props.warnings,
    ),
    // a trailing newline adds no line to a pre
    currentLines = createMemo(
      () => props.code.replace(/\n$/, "").split("\n").length + Number(trailingNewline()),
    ),
    // only worked out while shown
    changes = createMemo(() =>
      !comparing() || props.previous === undefined ? [] : diff(props.previous, props.code),
    ),
    lines = createMemo(() => (comparing() ? (changes()?.length ?? 1) : currentLines())),
    lineStarts = (code: string) => {
      const starts = [0];
      for (let i = 0; i < code.length; i++) if (code[i] === "\n") starts.push(i + 1);
      return starts;
    },
    changeRows = createMemo(() => {
      const before = props.previous ?? "",
        after = props.code,
        sources = {
          before: { starts: lineStarts(before), marks: props.marks?.(before) ?? [] },
          after: { starts: lineStarts(after), marks: props.marks?.(after) ?? [] },
        };
      return (changes() ?? []).map((line) => {
        const source = sources[line.source],
          start = source.starts[line.index] ?? 0,
          end = start + line.text.length;
        return {
          line,
          marks: source.marks.flatMap((mark) => {
            const from = Math.max(start, mark.start),
              to = Math.min(end, mark.end);
            return from < to ? [{ ...mark, start: from - start, end: to - start }] : [];
          }),
        };
      });
    });
  createEffect(
    () =>
      [
        comparing(),
        props.code,
        warnings.warnings(),
        props.lang,
        props.languages,
        props.marks,
      ] as const,
    ([isComparing, code, found, lang, languages, marks]) => {
      if (isComparing) return;
      const node = $code?.firstChild;
      if (!(node instanceof Text)) return;
      // the dots are drawn under the code, not in it, so it's read and copied as written
      const painted = paintCode(node, code, {
        lang,
        languages,
        marks,
        warnings: found,
        dots: false,
      });
      warnings.setRanges(painted.ranges);
      onCleanup(painted.clear);
    },
  );
  return (
    <CodeFrame
      {...props}
      lines={lines()}
      // in the version each line is from, so a removed line and the one added in its place share one
      numbers={comparing() ? changes()?.map((line) => line.index + 1) : undefined}
      // what's shown: each line marked kept, removed or added, as a unified diff's are
      copyText={
        comparing()
          ? changes()
              ?.map((line) => `${line.sign}${line.text}`)
              .join("\n")
          : undefined
      }
      warnings={warnings}
      comparing={comparing()}
      onCompare={props.previous === undefined ? undefined : () => setComparing((value) => !value)}
    >
      <Show
        when={!comparing()}
        fallback={
          <pre
            tabindex="0"
            class={[
              "overflow-x-auto rounded-[inherit] focus-visible:-outline-offset-2",
              mono,
              codePadding(props),
            ]}
          >
            <For
              each={changeRows()}
              fallback={<span class="text-fl-muted">Too much changed to compare.</span>}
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
        }
      >
        {/* focusable, so it scrolls with the keyboard */}
        <pre
          tabindex="0"
          aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
          onPointerMove={(event) =>
            warnings.sync(warnings.underPointer(event.clientX, event.clientY))
          }
          onPointerLeave={warnings.hideSoon}
          onScroll={warnings.hide}
          class={[
            "overflow-x-auto rounded-[inherit] focus-visible:-outline-offset-2",
            mono,
            codePadding(props),
          ]}
        >
          {/* the dots and the code in one grid cell, so they line up as long lines scroll */}
          <span class="grid">
            <Show when={props.renderSpaces}>
              <span
                aria-hidden="true"
                class="[grid-area:1/1] select-none pointer-events-none"
                style={{ color: dots }}
              >
                {underlay(props.code)}
              </span>
            </Show>
            <code
              ref={(el) => ($code = el)}
              class={[
                "[grid-area:1/1]",
                trailingNewline() && "after:block after:h-6 after:select-none after:content-['']",
              ]}
            >
              {props.code}
            </code>
          </span>
        </pre>
      </Show>
    </CodeFrame>
  );
}
