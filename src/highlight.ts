import { tokenize, type ShjLanguages, type ShjTheme, type ShjToken } from "rangi";
import { github } from "rangi/themes";

// a stretch of code to colour as a token type, or as a warning or a run of spaces
type Mark = {
  /** Where it starts, as an offset into the code. */
  start: number;
  /** Where it ends, as an offset into the code. */
  end: number;
  /** The token type it's coloured as, e.g. `"var"`. */
  type: ShjToken | "error" | "warning" | "info" | "space";
  /**
   * Which wins where marks overlap, the higher; a language's own tokens are 0.
   * @default 1
   */
  priority?: number;
};

// github's light or dark colour, following the page's color-scheme
const colour = (pick: (theme: ShjTheme) => string | undefined) =>
  `light-dark(${pick(github.light)}, ${pick(github.dark)})`;

// the gutter's line numbers and comments, in float's own grey, as github's is too faint on its
// surfaces; and the dots for spaces, quieter
const numbers = "var(--color-fl-subtle)",
  dots = `color-mix(in oklab, ${numbers} 50%, transparent)`;

// each type's look, from the theme objects, so not expressible as tailwind classes
const looks: Record<string, string> = {
  ...Object.fromEntries(
    (Object.keys(github.dark.tokens) as ShjToken[]).map((type) => [
      type,
      `color: ${colour((theme) => theme.tokens[type])}`,
    ]),
  ),
  cmnt: `color: ${numbers}`,
  // solid red: github-dark's error colour reads as amber, and wavy as a spelling error
  error: "text-decoration: underline solid var(--color-fl-danger) 2px",
  warning: "text-decoration: underline solid var(--color-fl-warning-fill) 2px",
  info: "text-decoration: underline solid var(--color-fl-info) 2px",
  space: `color: ${dots}`,
};
const style = document.createElement("style");
document.head.append(style);

// page-wide, so each block adds and removes its own ranges; per priority, so marks beat tokens
const highlight = (type: string, priority: number) => {
  const name = `fl-code-${type}-${priority}`;
  let found = CSS.highlights.get(name);
  if (!found) {
    found = new Highlight();
    found.priority = priority;
    CSS.highlights.set(name, found);
    // only where code is, as safari can paint a range over text outside it
    style.sheet!.insertRule(`:is(pre, code)::highlight(${name}) { ${looks[type]}; }`);
  }
  return found;
};

// colours the code in a text node: its tokens, if it has a language, then its marks over them;
// returns each mark's range, and a function that removes them all
function paint(
  node: Text,
  code: string,
  opt: { lang?: string; languages?: ShjLanguages; marks?: Mark[] },
) {
  const mine: [Highlight, Range][] = [],
    add = (type: string, start: number, end: number, priority: number) => {
      const range = new Range();
      range.setStart(node, start);
      range.setEnd(node, end);
      // without the highlight api the code is still there, uncoloured
      if ("highlights" in CSS) {
        const target = highlight(type, priority);
        target.add(range);
        mine.push([target, range]);
      }
      return range;
    };
  let at = 0;
  for (const { text, type } of opt.lang ? tokenize(code, opt as { lang: string }) : []) {
    if (type) add(type, at, at + text.length, 0);
    at += text.length;
  }
  const ranges = (opt.marks ?? []).map((mark) =>
    add(mark.type, mark.start, mark.end, mark.priority ?? 1),
  );
  return { ranges, clear: () => mine.forEach(([target, range]) => target.delete(range)) };
}

export { dots, numbers, paint, type Mark };
