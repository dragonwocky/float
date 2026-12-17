import { createEffect, createMemo, type Accessor } from "solid-js";

import { diff, type DiffLine } from "./changes";
import { paintCode, type CodeProps } from "./code";
import type { Mark } from "./highlight";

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
