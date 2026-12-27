// a letter, digit or symbol, not a shortcut
const printable = (event: KeyboardEvent) =>
  event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey;

// finds the next item starting with what's typed, as browsers' own lists do
const createTypeahead = <T>(textOf: (item: T) => string) => {
  let typed = "",
    typedAt = 0;
  // at is the current item's place, or -1
  return (items: T[], at: number, event: Pick<KeyboardEvent, "key" | "timeStamp">) => {
    const key = event.key.toLowerCase();
    typed = event.timeStamp - typedAt > 500 ? key : typed + key;
    typedAt = event.timeStamp;
    // a key again steps through the items it starts; more of a word stays put while it still matches
    const again = typed === key.repeat(typed.length),
      from = again ? at + 1 : Math.max(at, 0),
      query = again ? key : typed;
    return [...items.slice(from), ...items.slice(0, from)].find((item) =>
      textOf(item).trim().toLowerCase().startsWith(query),
    );
  };
};

export { createTypeahead, printable };
