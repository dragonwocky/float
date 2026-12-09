# Changelog

## 0.2.0 — unreleased

### Breaking

- Source moved to `src`, and `theme` is now `scheme`.
- Commands is Palette, and `setCommands` is `setPalette`. Code's `spaces` is `renderSpaces`.
- `scheme()` is the chosen scheme, in place of `schemeChoice()`. `setScheme` takes
  `"system"`.
- Text's tones are muted, subtle, accent and danger. Success and warning are for icons only.
- Heading, Title and Section's heading have no margins: a Stack spaces them.
- `highlight`, `spread`, `types` and the shortcuts record are no longer exported. Button and
  Item's `shortcut` take keys, e.g. `[mod, "K"]`.
- Select and Combobox take `match(query, label)` in place of matching what's contained.
- A Table's `Sort` names its column by key or label, not by position: `{ by: string; dir }`.
  Columns take an optional `key`. Hiding or reordering columns no longer moves the sort.
  TableEditor sorts by its headings' labels.

### Added

- Pagination.
- Date and DateRange pickers.
- Shortcut, and `motion`'s `duration`.
- Table: `sort: true` with `sort` and `setSort`, for rows sorted elsewhere, e.g. by a server.
- Code: `previous`, to compare with an earlier version, numbered as each version is.
  Also line numbers, files, marks and warnings, as CodeEditor has.
- Select: clearable, full width, an icon, and your own trigger.
- Search: its own clear button.
- Secret: read-only values you can reveal.
- Stack: `wrap={false}` keeps a horizontal stack on one line.
- A link Button can open in a new tab.
- Sidebar: `brand`, which links to the app's root, and a theme select with system.
- Progress takes tones. Icon's tones gain info.
- Text takes `alert`, for an error that's read out as it appears.
- Inline: Text within a line, where a paragraph can't go, e.g. beside a toolbar's buttons.

### Fixed

- Combobox: Enter with nothing typed submits its form.
- Canvas: opens with its layers centred, and resetting zoom centres them.
- The Sidebar's scrollbar runs as tall as the Page.
- float compiles in dev once installed.

## 0.1.0 — 2026-12-07

First release.
