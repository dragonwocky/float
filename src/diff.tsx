import { createEffect, createMemo, type Accessor } from "solid-js";

import { paintCode, type CodeProps } from "./code";
import type { Mark } from "./highlight";

export type DiffLine = {
  sign: " " | "+" | "-";
  text: string;
  source: "before" | "after";
  index: number;
};

// each line kept, removed or added, by the longest run of lines both share; undefined when too
// much changed to compare
export const diff = (before: string, after: string): DiffLine[] | undefined => {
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

export function DiffLineView(props: {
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
      return painted.clear;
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

const lineStarts = (code: string) => {
  const starts = [0];
  for (let i = 0; i < code.length; i++) if (code[i] === "\n") starts.push(i + 1);
  return starts;
};

// the lines of after against before, each with its marks; only worked out while active
export const createDiff = (props: {
  before: Accessor<string | undefined>;
  after: Accessor<string>;
  active: Accessor<boolean>;
  marks: Accessor<((code: string) => Mark[]) | undefined>;
}) => {
  const changes = createMemo(() => {
      const before = props.before();
      return !props.active() || before === undefined ? [] : diff(before, props.after());
    }),
    rows = createMemo(() => {
      const before = props.before() ?? "",
        after = props.after(),
        marks = props.marks(),
        sources = {
          before: { starts: lineStarts(before), marks: marks?.(before) ?? [] },
          after: { starts: lineStarts(after), marks: marks?.(after) ?? [] },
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
  return { changes, rows, lines: () => changes()?.length ?? 1 };
};

// git's conflict markers, around a change's two sides
const OPEN = "<<<<<<<",
  SPLIT = "=======",
  CLOSE = ">>>>>>>";

// after merged into before, with each change's two sides left between conflict markers to resolve
export const withConflicts = (
  before: string,
  after: string,
  labels: { before: string; after: string },
) => {
  const block = (removed: string[], added: string[]) =>
    removed.length || added.length
      ? [`${OPEN} ${labels.before}`, ...removed, SPLIT, ...added, `${CLOSE} ${labels.after}`]
      : [];
  const lines = diff(before, after);
  // too much changed to compare: the whole of each
  if (!lines) return block(before.split("\n"), after.split("\n")).join("\n");
  const out: string[] = [];
  let removed: string[] = [],
    added: string[] = [];
  for (const line of lines) {
    if (line.sign === "-") removed.push(line.text);
    else if (line.sign === "+") added.push(line.text);
    else {
      out.push(...block(removed, added), line.text);
      removed = [];
      added = [];
    }
  }
  return [...out, ...block(removed, added)].join("\n");
};

// a change still to resolve, by line: its markers, -1 for one that's missing
export type Conflict = {
  open: number;
  split: number;
  close: number;
  before: string;
  after: string;
};

// every change left between markers; a marker out of place is one too, so it's never saved
export const conflictsIn = (code: string): Conflict[] => {
  const lines = code.split("\n"),
    found: Conflict[] = [],
    label = (line: string | undefined, marker: string) => line?.slice(marker.length).trim() ?? "";
  for (let i = 0; i < lines.length; i++) {
    const opens = lines[i].startsWith(OPEN),
      stray = lines[i] === SPLIT || lines[i].startsWith(CLOSE);
    if (!opens && !stray) continue;
    if (stray) {
      found.push({ open: -1, split: -1, close: i, before: "", after: "" });
      continue;
    }
    let split = -1,
      close = -1,
      j = i + 1;
    for (; j < lines.length && !lines[j].startsWith(OPEN); j++) {
      if (lines[j] === SPLIT && split < 0) split = j;
      else if (lines[j].startsWith(CLOSE)) {
        close = j;
        break;
      }
    }
    found.push({
      open: i,
      split,
      close,
      before: label(lines[i], OPEN),
      after: close < 0 ? "" : label(lines[close], CLOSE),
    });
    if (close >= 0) i = close;
    else i = j - 1;
  }
  return found;
};

// the code with a change resolved to one side, or both, in order
export const resolve = (code: string, conflict: Conflict, side: "before" | "after" | "both") => {
  const lines = code.split("\n"),
    { open, split, close } = conflict;
  if (open < 0 || split < 0 || close < 0) return code;
  const kept = {
    before: lines.slice(open + 1, split),
    after: lines.slice(split + 1, close),
    both: [...lines.slice(open + 1, split), ...lines.slice(split + 1, close)],
  }[side];
  return [...lines.slice(0, open), ...kept, ...lines.slice(close + 1)].join("\n");
};

{
  const merged = withConflicts("a\nb\nc\n", "a\nx\nc\nd\n", { before: "old", after: "new" }),
    found = conflictsIn(merged);
  console.assert(
    merged
      === "a\n<<<<<<< old\nb\n=======\nx\n>>>>>>> new\nc\n<<<<<<< old\n=======\nd\n>>>>>>> new\n",
    "each change's sides between markers, the rest as it was",
  );
  console.assert(
    resolve(resolve(merged, found[1], "after"), found[0], "before") === "a\nb\nc\nd\n",
    "a resolved change leaves the side kept",
  );
  console.assert(
    conflictsIn("a\n=======\nb").length === 1 && conflictsIn("<<<<<<< x\na").length === 1,
    "a lone marker is a conflict too",
  );
}
