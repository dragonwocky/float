import { tokenize, type ShjLanguages, type ShjTheme, type ShjToken } from "rangi";
import { github } from "rangi/themes";

// a stretch of code to colour as a token type, or as a warning or a run of spaces
type Mark = {
  start: number;
  end: number;
  type: ShjToken | "error" | "warning" | "info" | "space";
  priority?: number;
};

// github's light or dark colour, following the page's color-scheme
const colour = (pick: (theme: ShjTheme) => string | undefined) =>
  `light-dark(${pick(github.light)}, ${pick(github.dark)})`;

// the gutter's line numbers and comments, in float's own grey, as github's is too faint on its
// surfaces; and the dots for spaces, quieter
const numbers = "var(--color-fl-subtle)",
  dots = `color-mix(in oklab, ${numbers} 50%, transparent)`;

// from the theme objects, so not expressible as tailwind classes; added once, for every block
const style = document.createElement("style");
style.textContent = [
  ...(Object.keys(github.dark.tokens) as ShjToken[]).map(
    (type) => `::highlight(fl-code-${type}) { color: ${colour((theme) => theme.tokens[type])}; }`,
  ),
  `::highlight(fl-code-cmnt) { color: ${numbers}; }`,
  // solid red: github-dark's error colour reads as amber, and wavy as a spelling error
  "::highlight(fl-code-error) { text-decoration: underline solid var(--color-fl-danger) 2px; }",
  "::highlight(fl-code-warning) { text-decoration: underline solid var(--color-fl-warning-fill) 2px; }",
  "::highlight(fl-code-info) { text-decoration: underline solid var(--color-fl-info) 2px; }",
  `::highlight(fl-code-space) { color: ${dots}; }`,
].join("\n");
document.head.append(style);

// highlights are page-wide, so each block adds and removes only its own ranges
const highlight = (type: string, priority: number) => {
  let found = CSS.highlights.get(`fl-code-${type}`);
  if (!found) {
    found = new Highlight();
    found.priority = priority;
    CSS.highlights.set(`fl-code-${type}`, found);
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
