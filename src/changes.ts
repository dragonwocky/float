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

// a file's two versions: current, as it was, and incoming, with the changes; as Code's diff and
// value, or a CodeEditor's merge and value
export type Split = { current: string; incoming: string };

// a file merged with git's conflict markers, e.g. from a merge or a rebase, as its two versions:
// each change's side above ======= in current, below in incoming; a diff3 base is left out
export const splitMerge = (merged: string): Split => {
  const before: string[] = [],
    after: string[] = [];
  let side: "both" | "above" | "base" | "below" = "both";
  for (const line of merged.split("\n")) {
    if (side === "both" && line.startsWith(OPEN)) side = "above";
    else if (side === "above" && line.startsWith("|||||||")) side = "base";
    else if ((side === "above" || side === "base") && line === SPLIT) side = "below";
    else if (side === "below" && line.startsWith(CLOSE)) side = "both";
    else if (side !== "base") {
      if (side !== "below") before.push(line);
      if (side !== "above") after.push(line);
    }
  }
  if (side !== "both") throw new Error("splitMerge: a change isn't closed by >>>>>>>");
  return { current: before.join("\n"), incoming: after.join("\n") };
};

// a unified diff, e.g. git's, as each file's two versions, by its path where it names one. only
// one with full context, e.g. git diff -U99999, holds whole files, so a gap between hunks throws
// rather than giving part of one; a change without text, e.g. a rename, is left out
export const splitDiff = (patch: string): (Split & { path?: string })[] => {
  const files: (Split & { path?: string })[] = [],
    lines = patch.split("\n"),
    full = "splitDiff: hunks leave lines out; pass a diff with full context, e.g. git diff -U99999";
  let i = 0;
  while (i < lines.length) {
    // its header, up to its first hunk, or the next file's
    let path: string | undefined;
    for (; i < lines.length && !lines[i].startsWith("@@"); i++) {
      const line = lines[i];
      if (line.startsWith("diff --cc") || line.startsWith("diff --combined"))
        throw new Error("splitDiff: a merge's combined diff has more than two versions");
      if (line.startsWith("Binary files") || line === "GIT binary patch")
        throw new Error("splitDiff: a binary file has no text to compare");
      if (line.startsWith("--- ") && line !== "--- /dev/null") path ??= name(line);
      if (line.startsWith("+++ ") && line !== "+++ /dev/null") path = name(line);
      // a change without text, e.g. a rename, has no hunk before the next file's
      if (line.startsWith("diff --git")) path = undefined;
    }
    if (i >= lines.length) break;
    const before: string[] = [],
      after: string[] = [];
    // whether each ends in a line break, as a file usually does
    let ended = { before: true, after: true },
      at = 1;
    while (i < lines.length && lines[i].startsWith("@@")) {
      const hunk = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(lines[i]);
      if (!hunk) throw new Error(`splitDiff: can't read ${lines[i]}`);
      const start = Number(hunk[1]),
        count = hunk[2] === undefined ? 1 : Number(hunk[2]);
      // an empty file's hunk starts at 0
      if (Math.max(start, 1) !== at && !(count === 0 && at === 1)) throw new Error(full);
      let removed = count,
        added = hunk[4] === undefined ? 1 : Number(hunk[4]);
      i++;
      let last: "before" | "after" | "both" = "both";
      while (i < lines.length && (removed > 0 || added > 0 || lines[i].startsWith("\\"))) {
        const line = lines[i++],
          sign = line[0] ?? " ",
          text = line.slice(1);
        if (sign === "\\") {
          if (last !== "after") ended = { ...ended, before: false };
          if (last !== "before") ended = { ...ended, after: false };
        } else if (sign === "-") {
          before.push(text);
          removed--;
          last = "before";
        } else if (sign === "+") {
          after.push(text);
          added--;
          last = "after";
        } else {
          before.push(text);
          after.push(text);
          removed--;
          added--;
          last = "both";
        }
      }
      at = Math.max(start, 1) + count;
    }
    const whole = (side: string[], end: boolean) =>
      side.length ? side.join("\n") + (end ? "\n" : "") : "";
    files.push({
      path,
      current: whole(before, ended.before),
      incoming: whole(after, ended.after),
    });
  }
  return files;
};

// a/src/x.ts, as src/x.ts; without git's prefixes, as written
const name = (line: string) => {
  const path = line.slice(4).split("\t")[0];
  return /^[ab]\//.test(path) ? path.slice(2) : path;
};
