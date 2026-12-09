import type { JSX } from "@solidjs/web";
import { createEffect, createMemo } from "solid-js";

import {
  CodeFrame,
  codePadding,
  createWarnings,
  mono,
  paintCode,
  SPACES,
  type CodeProps,
  type Warning,
} from "../code";
import type { Mark } from "../highlight";

export default function CodeEditor(
  props: CodeProps & {
    label: string;
    value: string;
    setValue: (value: string) => void;
    toolbar?: JSX.Element;
    actions?: JSX.Element;
    // indentation and runs of spaces shown as dots, on unless false
    renderSpaces?: boolean;
  },
) {
  let $pre: HTMLPreElement | undefined,
    $gutter: HTMLDivElement | undefined,
    // tab indents; escape then tab moves focus on, so the field isn't a keyboard trap
    escaped = false;
  const warnings = createWarnings(
      () => props.value,
      () => props.warnings,
    ),
    lines = createMemo(() => props.value.split("\n").length),
    dotted = () => props.renderSpaces ?? true;

  createEffect(
    () =>
      [
        props.value,
        warnings.warnings(),
        props.lang,
        props.languages,
        props.marks,
        dotted(),
      ] as const,
    ([code, found, lang, languages, marks, dots]) => {
      const node = $pre?.firstChild;
      if (!(node instanceof Text)) return;
      const painted = paintCode(node, code, { lang, languages, marks, warnings: found, dots });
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
    <CodeFrame
      {...props}
      // as TableEditor does, it runs to a modal form's edges
      bleed
      code={props.value}
      lines={lines()}
      warnings={warnings}
      gutterRef={(el) => ($gutter = el)}
      // the code's, not the file tabs' or copy button's, which have their own
      frameClass="has-[textarea:focus]:outline-2 -outline-offset-1 outline-fl-accent"
    >
      {/* the coloured copy the transparent textarea is typed over */}
      <pre
        ref={(el) => ($pre = el)}
        aria-hidden="true"
        class={[
          "absolute inset-0 m-0 overflow-hidden pointer-events-none",
          mono,
          codePadding(props, true),
        ]}
      >
        {/* a trailing newline only shows as a line with something after it */}
        {`${dotted() ? props.value.replace(SPACES, (run) => "·".repeat(run.length)) : props.value}\n`}
      </pre>
      <textarea
        aria-label={props.label}
        aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        wrap="off"
        value={props.value}
        onInput={(event) => props.setValue(event.currentTarget.value)}
        onKeyDown={onKeyDown}
        onKeyUp={(event) => event.key !== "Escape" && sync(event.currentTarget)}
        onClick={(event) => sync(event.currentTarget, { x: event.clientX, y: event.clientY })}
        onPointerMove={(event) => sync(event.currentTarget, { x: event.clientX, y: event.clientY })}
        onPointerLeave={warnings.hideSoon}
        onBlur={warnings.hideSoon}
        onScroll={(event) => {
          warnings.hide();
          if (!$pre) return;
          $pre.scrollTop = event.currentTarget.scrollTop;
          $pre.scrollLeft = event.currentTarget.scrollLeft;
          if ((props.lineNumbers ?? true) && $gutter)
            $gutter.scrollTop = event.currentTarget.scrollTop;
        }}
        class={[
          "relative block m-0 w-full min-h-64 field-sizing-content resize-none bg-transparent outline-none",
          mono,
          codePadding(props),
          "text-transparent caret-fl-fg selection:bg-fl-accent/25 selection:text-transparent",
        ]}
      />
    </CodeFrame>
  );
}

export { type Mark, type Warning };
