// the lines that changed between two versions of some code, and conflicts left to resolve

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

// git's conflict markers, around a change's two sides
const OPEN = "<<<<<<<",
  SPLIT = "=======",
  CLOSE = ">>>>>>>";

// after merged into before, with each change's two sides left between bare conflict markers to
// resolve: before's above =======, after's below. Unlabelled, so nothing in them reads as content
export const withConflicts = (before: string, after: string) => {
  const block = (removed: string[], added: string[]) =>
    removed.length || added.length ? [OPEN, ...removed, SPLIT, ...added, CLOSE] : [];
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
export type Conflict = { open: number; split: number; close: number };

// every change left between markers; a stray end is one too, so it's never saved. a lone
// ======= isn't, as Markdown underlines headings with it
export const conflictsIn = (code: string): Conflict[] => {
  const lines = code.split("\n"),
    found: Conflict[] = [];
  for (let i = 0; i < lines.length; i++) {
    const opens = lines[i].startsWith(OPEN),
      stray = lines[i].startsWith(CLOSE);
    if (!opens && !stray) continue;
    if (stray) {
      found.push({ open: -1, split: -1, close: i });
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
    found.push({ open: i, split, close });
    if (close >= 0) i = close;
    else i = j - 1;
  }
  return found;
};
