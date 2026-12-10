# Changelog

## 0.3.1 (2026-12-10)

### Added

- Profile: `items`, a menu it opens, e.g. of their account's actions, with a Menu's keys and semantics.
- `createMenu(items)`, a Menu's list, its trigger's props, and the style of what it opens beside, for a button of another component's to open it.

## 0.3.0 (2026-12-10)

### Breaking

- Code, CodeEditor: `warnings` are yellow, and no longer stop a CodeEditor's form being submitted; pass what should as `errors`, which do, as a change left to resolve does. What's listed under the code ends in a full stop.

### Added

- Sidebar: `railed()`, true when it's collapsed to a rail beside the page, rather than to the bar above it on a phone, so what's beside the brand, e.g. a version, can be kept on the bar.
- Text and Action take every tone: `info`, `success` and `warning`, which an Action is coloured on hover, as with `danger`.
- `--fl-info-fill`, `--fl-success-fill`, `--fl-warning-fill` and `--fl-danger-fill`, for each status's dots and bars.
- Code, CodeEditor: `errors`, in red, and `infos`, advice in blue, the same shape as `warnings`.
- Tabs: a link's `#id` opens the tab with that id, on arriving and while the page is open; choosing a tab puts its id in the address, so a reload keeps it.
- CodeEditor: changes left between git's conflict markers are tinted by side and warned on, with buttons to keep one side of the change at the caret; the field is invalid until each is resolved, so its form can't be saved.
- `withConflicts(before, after)` merges two versions of a file, leaving each change between bare conflict markers for CodeEditor to resolve, before's lines above `=======` and after's below; `conflictsIn(code)` finds those left.

### Changed

- Inter and Lora are bundled rather than loaded from rsms.me and jsdelivr, so an app that can't reach the internet has them, and serves them itself. Inter is rsms's own variable font files, whole, as rsms.me served them; Lora is `@fontsource-variable/lora`.

### Fixed

- Success and warning colours read as text in light mode, at 4.5:1 or more on every surface, as danger and info do. Warning text is amber there, as yellow that dark looks brown, while dots, bars and code underlines use each status's fill, a clear 500 shade.
- Select: a multiple select's list ends with Select all, or Clear all once everything's chosen, again.
- Code, CodeEditor: warnings are listed inside the frame, within its focus outline and clear of a form's actions below it.
- Canvas: opens with everything in view, zoomed out as far as that takes, rather than at 100% from the top left of items that don't fit. The reset button is now Zoom to fit, which returns there; 0 still zooms to 100%.
- Code: its highlights are cleared as the code or diff changes, rather than left behind.
- Button, Menu: an accent one's outline is drawn inside it, so it's as tall as the buttons beside it.
- Table: cells don't wrap, as the table scrolls sideways instead.
- TableEditor: no select-all checkbox when there are no rows to select.
- Button, Menu: as tall as an input, select or page button beside them (32px, from 28px).
- Input, Textarea, Combobox, Select, Segmented, FileDrop, Checkbox, Radios, Switch: an error's red edge is the border and a ring inside it, so an invalid field is no bigger than those beside it.

## 0.2.3 (2026-12-10)

### Changed

- CodeEditor: drawn as a table is, so it runs to a modal form's edges, as TableEditor does.

## 0.2.2 (2026-12-10)

### Changed

- Code: drawn as a table is, so it runs to a bleed context's edges, e.g. a `bleed` Notice's.
- Code, CodeEditor: the filename and tabs row has a table header's background.

### Fixed

- Notice: content fills its width, so code blocks and other wide content aren't sized to fit.

## 0.2.1 (2026-12-09)

### Breaking

- Code: rename `previous` to `diff`.

### Added

- CodeEditor: `toolbar` controls beside copy and `actions` below the code.
- Notice: `bleed` lets content use its full inner width.
- Stack: `breakpoint="none"` keeps a horizontal stack at every size.

### Fixed

- CodeEditor: the actions bar follows the editor's rounded bottom corners.

## 0.2.0 (2026-12-09)

### Breaking

- A Table's `Sort` names its column by key or label, not by position: `{ by: string; dir }`.
  Columns take an optional `key`. Hiding or reordering columns no longer moves the sort.
  TableEditor sorts by its headings' labels.

### Added

- Pagination.
- Date and DateRange pickers.
- Table: `sort: true` with `sort` and `setSort`, for rows sorted elsewhere, e.g. by a server.
- Code: `previous`, to compare with an earlier version, numbered as each version is.
- Select: clearable, full width, an icon, and your own trigger.
- Search: its own clear button.
- Secret: read-only values you can reveal.
- Stack: `wrap={false}` keeps a horizontal stack on one line.
- A link Button can open in a new tab.
- Sidebar: the brand links to the app's root.
- Text takes `alert`, for an error that's read out as it appears.
- Inline: Text within a line, where a paragraph can't go, e.g. beside a toolbar's buttons.

### Changed

- Canvas: its zoom controls are buttons, with no percentage, and resetting zoom centres what's
  in it.
- Sidebar: its theme picker is a Select, and changing theme keeps its scroll.

### Fixed

- Combobox: Enter with nothing typed submits its form.

## 0.1.0 (2026-12-08)

First release.
