# Changelog

## Unreleased

### Fixed

- Tabs: a tab that's been left no longer crashes Chromium 159 as a Menu's items or a Select's options open. The browser's find in page only looks in the open tab now, rather than opening the one that has it.

## 0.4.5 (2026-12-28)

### Breaking

- Canvas: its items, by their left edges and the middles of their heights, and the view stay where they are as `boxes` change, rather than all being placed again. Only those that a new or larger one would be over are pushed out of its way. To place them all again, change `arrangement`.
- CanvasLayer: at least as tall as its box, rather than only what it holds. Give a box its layer's own height if it had more.
- Canvas: `setMoved` is also called when an item that was dragged is pushed or resized, not only as one is dragged.

### Added

- Canvas: `arrangement` places its items again, and brings them into view, when it changes, and `near` is where a new one goes. The `Point` type is exported.
- SecretInput: `suffix`, as on Input, goes before its button, and `reveals` is what its button says it reveals, if not its label.
- TagInput: `icon` goes before each tag and suggestion, and a suggestion can be `{ value, label, icon }`, as a Select's option, to be shown as something other than its value.
- `pointerAt` is where a `contextmenu` event was, or nothing if a key opened it.
- Sidebar: on narrow windows, it slides in over the page as it's opened, and back out as it's closed, unless reduced motion is asked for.
- Text, Inline: a `danger`, `warning` or `info` one with `alert` starts with its tone's icon, as a field's error does.
- Button: `tooltip` says more about it on hover or focus, without changing its name.
- Code, CodeEditor: each error, warning and info listed under the code starts with its icon.

### Fixed

- Select: a letter pressed again quickly moves on to the next option it starts, rather than staying put. Menu: so does a capital.
- TagInput, SecretInput: disabled, they're left out of what their form submits, as any disabled field is.
- Modal, Dialog: `onClose` is called once for a click outside, rather than twice.
- SchemaFields: a file that finishes uploading after another was chosen in its place, or it was removed, is no longer kept.
- SchemaFields: adding or removing one of several files uploads only those not uploaded yet, rather than all of them again.
- Buttons that clear, sort by, add to, edit, remove, reveal or hide something keep the capitals of a name or acronym in its label, e.g. "Clear API key" or "Reveal GitHub token", rather than lowercasing it all.
- RichEditor: a table's row and column menus, long-pressed, open as by a pointer rather than a key.
- ContextMenu: opens with the pointer just inside its corner, rather than above it. By a key, it no longer covers what's focused when it opens upwards.
- Input: its placeholder is as muted with a prefix or suffix as without.
- Tooltip: always in the sans font, rather than its trigger's, e.g. a SecretInput's.
- TagInput: a suggestion with a comma in it is added whole, rather than split into several tags.
- TagInput: with `single`, its list closes once there's a tag, rather than covering what's under it, and a click in it opens it again.
- Sidebar: on narrow windows, its footer, e.g. a Profile, doesn't load again each time it's opened.
- Sidebar: on narrow windows, the bar above the page stays in view behind it while it's open, rather than going blank.
- Select: its options don't wrap where it's near the window's edge; its dropdown is as wide as the longest, and opens towards the side with room. One wider than the window is cut short.
- Code: in a Skeleton, its lines are drawn as bars, rather than an empty card.
- Table: an icon's Button in a cell is centred in its row, rather than sitting above its middle.
- Table: in a Skeleton, a cell with a Stack or Text in it is drawn, rather than left blank.

## 0.4.4 (2026-12-23)

### Added

- Notice: `size="large"` fills it with its tone, with its title as big as a heading, to be read at a glance, e.g. a scanner's result.
- ListRow: `wrap` runs its text onto more lines when it doesn't fit, rather than scrolling the List sideways, with its icon and meta on its first line.

### Fixed

- Title: breadcrumbs collapsed into a menu link to the right place in an app with a base, which was put on them twice.

## 0.4.3 (2026-12-20)

### Added

- Notice: `href` makes it a link, named by its `title`.
- TableEditor: a column's `static`, for what isn't a field, lines it up with the fields' text.

### Fixed

- Fields, secondary and danger Buttons have a solid fill, so what's behind them, e.g. a Canvas's dots, doesn't show through, and disabled ones match the page or surface they're on.
- Select: "Select all" and "Clear all" are as tall as they were, and don't cover the dropdown's corners.
- Profile: collapsed in a Sidebar, it's as tall as it was, so the buttons above it don't move.
- Badge: a link's is easier to tap.
- TableEditor, ListEditor: only fields are drawn bare in their rows, so a Badge or Radios in one keeps its outline.

## 0.4.2 (2026-12-20)

### Breaking

- Select: drawn the same in every browser, where those that can style a `<select>` had their own. It's a button over a listbox, so it isn't found by `select` in your styles or tests: use `[role=combobox]`.

### Added

- SidebarItem: `bar="start"` keeps it on the bar above the page on narrow windows beside the sidebar's toggle, rather than at the end.
- Select: `required`, so its form isn't submitted until something's chosen. SchemaFields gives it to the Selects of fields that aren't optional.
- Locale: `choose`, shown by a SchemaFields' Select before one's chosen.

### Fixed

- Input, Textarea: without `setValue`, what's typed is no longer lost as an error is shown or goes.
- Select: in browsers that can't style a `<select>`, Enter in its filter chooses the match for all that's typed, where it missed the last letter, its chosen value is read by screen readers, Home, End and Space work in its options, one without `setValue` can be changed, its form is given its first option when none is chosen, as is shown, and nothing when it's disabled.
- Title: breadcrumbs collapsed into a menu no longer make the page scroll sideways, and a long title wraps beside the menu, where it dropped under it.
- Sidebar: on narrow windows, the accent bar no longer covers the icon of a current link kept on the bar above the page, or slides down from it each time the sidebar's opened.
- Button, Select, DateInput, DateRangeInput: disabled, they have a solid background, so what's behind them, e.g. a Canvas's dots, doesn't show through.

## 0.4.1 (2026-12-19)

### Breaking

- Toaster is rendered by the Shell, and no longer exported: remove `<Toaster />` from your app, as `toast()` works without it. Its `class` is gone.

### Added

- TableEditor: `edited`, whether a row has changes to save, which keeps its `rowActions` shown.
- Router: `beforeNavigate(message)` asks before the page is left, by a link, `navigate`, Back, closing or reloading, until the function it returns is called.

### Changed

- Title: when its breadcrumbs and title don't fit on one line, the breadcrumbs collapse into a menu before the title, opened from its "…" button, where they wrapped onto more lines.

### Fixed

- TableEditor: sorted by a heading, a column's `cell` and `rowActions` are given the row's index in `rows`, where they were given its place as shown, so a button could act on another row.
- Sidebar: its `footer`, e.g. a Profile, alone, in a Button or opening a Menu, lines up with the items above it, expanded or collapsed.
- Type-checks in apps with `noImplicitReturns` and `noFallthroughCasesInSwitch` on, e.g. Nitro's tsconfig, as its source is checked with theirs.

## 0.4.0 (2026-12-18)

### Breaking

- The colour scheme is the theme, so it isn't mistaken for a schema: `scheme`, `getScheme`, `setScheme`, `toggleScheme` and `keepScheme` are `theme`, `getTheme`, `setTheme`, `toggleTheme` and `keepTheme`, its types `Scheme` and `SchemeChoice` are `Theme` and `ThemeChoice`, and `@dragonwocky/float/scheme` is `@dragonwocky/float/theme`. The choice is kept in local storage as `fl-theme`, where it was `fl-color-scheme`, so one already made is forgotten, and the device's is followed until it's chosen again.
- Shortcut is gone: it's a KbdGroup with `run`. `<Shortcut keys={[mod, "K"]} />` is now `<KbdGroup keys={[mod, "K"]} run />`, and `@dragonwocky/float/Shortcut` is `@dragonwocky/float/KbdGroup`.
- The package's entry names what it offers, rather than passing on everything each component's file exports, so float's own parts and helpers are no longer exported from it: Field's `Beside`, `Label`, `Notes`, `described` and `validation`, Menu's `createMenu`, Notice's `toneIcons`, Table's `SortButton`, `keyOf` and `nextSort`, and Sidebar's `InSidebar`. Everything documented is still exported.
- Combobox is TagInput, as it takes values typed in as tags, and Date and DateRange are DateInput and DateRangeInput, as `Date` hid JavaScript's own in any file that imported it. Inputs are named for what they take, as Input and SecretInput are; Field stays the wrapper for a control of your own.
- Tabs: `tab` and `setTab` for the app to keep the chosen tab, e.g. in the address with `param` and `setParam`; it no longer reads or writes the address's `#hash` itself, so links to a tab by `#id` no longer open it. A tab's button's id is its own, no longer the tab's id, so it can't clash with a Section's or a heading's.
- CodeEditor, RichEditor: `merge`, the current version, e.g. the one saved, which `value` is merged into as incoming, in place of `withConflicts`, `conflictsIn` and `Conflict`, which are gone. Each change between it and `value` is shown to resolve, kept in the field, so the value is only given once all are; without `merge`, git's conflict markers are text like any other, and no longer stop a form being saved. Pass the incoming version as `value` and the current as `merge`, rather than `withConflicts(before, after)` as `value`.
- CodeEditor goes in an Editor, the field around it, which has its `label`, `actions` at the end of its header, a `footer` bar under it, and `class`. Its `filename` is now `name`, and the `label` is shown above it, as any field's is; add `hideLabel` where its name says what it is. `<CodeEditor label="compose.yaml" filename="compose.yaml" value={…} actions={…} />` is now `<Editor label="compose.yaml" hideLabel actions={…}><CodeEditor name="compose.yaml" value={…} /></Editor>`. `files` is gone from it: give the Editor a CodeEditor for each, with a `value` and `lang` of its own, and `tab` and `setTab` in place of `filename` and `setFilename`.
- Code: `filename` is now `name`, as on CodeEditor, and `files` and `setFilename` are gone: put a Code for each file in a Frame, with a `value` and `lang` of its own, so nothing's swapped as the tab changes. `<Code files={["a.yaml", "b"]} filename={file()} setFilename={setFile} value={files[file()]} />` is now `<Frame><Code name="a.yaml" lang="yaml" value={a} /><Code name="b" value={b} /></Frame>`.
- Icons are Solar's, in its bold style with linear chevrons, from `@solar-icons/solid-v2`, where they were Lucide's: `@lucide/solid` is no longer a dependency, so install it yourself if you import it. Solar's are recommended for your own, e.g. `import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier"`; an em-sized one is its text's size, as float sets `--solar-size` to `1em`.
- Notice: announced only with `live`, where every one was a status, or an alert for danger, even when it was there from the start. Give `live` to one that appears in answer to something, e.g. a failed sync.
- Toasts is renamed Toaster: render `<Toaster />`. `toast(message, tone, description)` is now `toast(message, { description })` for neutral, and `toast.info`, `toast.success`, `toast.warning` and `toast.danger` for the tones; each returns what closes it.
- Fields share one set of props, `FieldProps`: `label`, `hideLabel`, `optional`, `hint` and `error`, spread onto Field. Select is drawn in a Field, so its hint and error are a Field's.
- An invalid field's edge is its border in red, without the ring inside it, and dark mode's red is softer, from red-400.
- Form: its actions sit on its panel under its fields wherever it is, as in a Dialog, rather than in a footer with its own fill and border; it's padded 24px, in a Dialog too, where it was 28px. A table in a form keeps its lines on a card, as in a Dialog. In a form straight on the page, a Table, List, TableEditor, Code, Frame or Editor keeps its border and rounded corners, in line with the form's fields.
- Switch: across its field, with the switch at the right of its label and hint.
- Nothing scrolls without a ScrollArea, and the browser's own scrollbars are no longer styled: an app's own scrolling boxes get the browser's default bars, so make them ScrollAreas. Page, Sidebar, Table, List, TableEditor, Code, Frame, Editor, Textarea, Tabs, Canvas, Palette, Select and TagInput scroll in one.
- Modal no longer scrolls: it's a column that shrinks to the window, so put what may not fit in a ScrollArea. Dialog does this for its form.
- Page: its scrolling element is a `div` with `role="main"`, not a `main`; its `class` is on its box.
- Textarea: `class` is on its box, which scrolls past 24rem, rather than on the `<textarea>`, which grows to fit.
- Select: its options scroll between its filter and select all, which stay put, rather than under them.
- Variants are named alike: a look is a `variant`, a size is `size="small"` or `"large"`, and a direction is `orientation`. Stack's `direction` is now `orientation`; Surface's `overlay` and `inverse` are `variant="overlay"` and `variant="inverse"`; FileDrop's `compact` is `variant="compact"`, as Palette's is; Button's `size="sm"` is `size="small"`; and Dialog's `wide` is `size="large"`.
- A component's parts are named for it, and documented on pages of their own: List's `Row` and `Empty` are `ListRow` and `ListEmpty`, Sidebar's `Group` and `Item` are `SidebarGroup` and `SidebarItem`, Canvas's `Layer` is `CanvasLayer`, and Surface's `Inner` is `SurfaceLayer`, as AvatarGroup and MenuGroup are already. Each is importable from its own path too, e.g. `@dragonwocky/float/ListRow`, where it was `@dragonwocky/float/List/Row`.
- Profile is static: its `href`, `onClick`, `target` and menu `children` are gone. Put it in a Button, e.g. `<Button href="/account"><Profile … /></Button>`, or in a Menu's MenuTrigger for a menu. Collapsed in the Sidebar it no longer has a tooltip of their name.
- Secret is only what's shown: a value read, not edited, to reveal. Its field is SecretInput, where `setValue` is optional, as on Input: without it, it keeps what's typed itself, where a Secret without `setValue` was read-only. `<Secret label value setValue>` is now `<SecretInput label value setValue>`; a read-only `<Secret label value>` stays as it is, and takes only `label`, `value`, `revealed`, `setRevealed` and `class`. `revealable` is gone, on both: give `revealed` without `setRevealed` for no button, e.g. `revealed={false}` for a SecretInput shown only while it's focused.
- Code: `code` is now `value`, as on CodeEditor.
- Progress: `tone` is gone; it's always the accent. Say how a task went beside it, e.g. in a Notice or a toast.
- Field: `group` and `disabled` are gone. For several controls under one name, use a Fieldset, whose legend is a heading, apart from its fields' labels: `<Field group label="Notify me by">{() => …}</Field>` is now `<Fieldset label="Notify me by">…</Fieldset>`, with its controls as children, which no longer get a `control` to spread. Its hint is under its legend.

- Palette is its field and results alone, drawn in place as a card, or in a Modal, where it focuses its field as it opens, starts empty each time, and closes the Modal once one's run; it takes `label` and `placeholder`, and no longer `onOpen`. For the app's search, render `<Modal label="Search" shortcut={[mod, "K"]} open={open()} setOpen={setOpen}><Palette search={search} /></Modal>` where `<Palette>` was, and call `setOpen(true)` where you called `setPalette(true)`; `setPalette` is gone, and loading what's searched as it opens goes in `setOpen`. The `Command` type is now `PaletteItem`.
- Modal is a popup of any size: it's as big as what's in it, where it was 448px wide; `wide` and `palette` are gone, and it's no longer a container for Stack's `breakpoint`, which Dialog is. Its form with a heading and actions is now Dialog: a Modal around a Form, given a `title`, `description`, `actions`, `onSubmit` and `size`. It's 512px wide, or 672px with `size="large"`.
- Action is gone: a Button with a `label` is an icon alone, named by the label, which its tooltip shows. Give it `size="small"` for Action's 28px. Its `tone`s are gone too: `confirm` is `variant="accent"`, `discard` is `variant="danger"`, and the rest are a plain Button.
- Button and Menu: `accent` is now `variant="accent"`, on the Button, or a Menu's MenuTrigger.
- Menu: it's made of parts, a MenuTrigger, the Button that opens it, then its MenuItems, so `label`, `variant`, `size` and `class` are gone from Menu: set them on the MenuTrigger, which takes a Button's props. `<Menu items={items} label="More">` is now `<Menu><MenuTrigger label="More">…</MenuTrigger><MenuItems>…</MenuItems></Menu>`. `items` is gone, with its entry objects and the `MenuItem` type: give Buttons, e.g. `<Button href="/settings">` for a link or `variant="danger"`, a `<Separator />` where `"separator"` was, and a `<MenuGroup label>` around a named group, as MenuItems' children.
- Table: `empty` is gone: give it a TableEmpty, as a List takes a ListEmpty. `<Table … empty="No deployments yet." />` is now `<Table …><TableEmpty><Text size="small" tone="muted">No deployments yet.</Text></TableEmpty></Table>`, left-aligned; a TableEmpty only pads what it's given, as a ListEmpty does.
- Code: `showTrailingNewline` is gone, as a trailing newline always shows as an empty line. `renderSpaces` is gone from Code and CodeEditor: Code never shows spaces as dots, as it's read and copied, and CodeEditor always does, as indentation is edited there. The `Info` type is gone: `infos` are `Warning`s.
- Select: `searchable` and `fullWidth` are gone. Past a dozen options, typing filters them; fewer jump to what's typed, as a native select does. It's as wide as its options; set a width with `class`.
- Stack: `breakpoint="none"` and `align="baseline"` are gone; leave `breakpoint` out to keep a stack across.
- Page: `restore` is gone: it always scrolls back to where it was, going back and forward, or to the `#hash` it's opened at.
- Theme: `fl-info-fill` is gone, and an info Dot is `fl-info`; `--fl-scrollbar` is gone, and ScrollArea's bars are `fl-subtle`, or `fl-fg` with more contrast.
- Corners are 2px rounder: float raises Tailwind's `--radius-xs` to `--radius-lg` to 4, 6, 8 and 10px, so controls are 8px and surfaces 10px. Your own `rounded-*` classes follow it.
- ListEmpty: only padded and left-aligned, so what you give it is laid out and styled as you write it, where it was centred in small muted text, e.g. an icon, a heading, a line and a Button in a Stack. For the old look, left-aligned, wrap it in `<Text size="small" tone="muted">`.
- Stack: `breakpoint` is now `responsive`, a boolean, as only `"sm"` was of use: `breakpoint="sm"` is now `responsive`, and `"md"` and `"lg"` are gone.
- Bullets and Numbers are Bulleted and Numbered: `<Bullets>` is now `<Bulleted>`, and `<Numbers>` is `<Numbered>`.
- Notice: `bleed` is gone: a Table, List, Code, Frame or Editor in one runs to its edges, and under its icon, by itself. `onDismiss` gives it a close button, without `dismissable`.
- Select: `triggerClass` and `pickerClass` are gone. A custom `trigger` is drawn as it's written, in an unstyled box, and hovered with `group-hover:`; `side="above"` opens its options above it. Calendar's month and year are small ghost Buttons.
- TableEditor: `columns` are definitions, as a Table's, `{ label, cell, width?, sort? }`, where they were a grid template; `headings` and `children` are gone. `<TableEditor columns="1fr 5rem" headings={["Item", "Qty"]}>{(row, set, i) => <><Input …/><Input …/></>}</TableEditor>` is now `<TableEditor columns={[{ label: "Item", cell: (row, set, i) => <Input …/> }, { label: "Qty", width: "5rem", cell: … }]} />`. `EditorHeading` is now `EditorColumn`.
- TableEditor only draws rows and sets them: what's in a row, adding, removing and checking them are the app's. `blank`, `add`, `check` and `drafts` are gone, with the add row, each row's remove, save and undo buttons, and `setRows` refusing a change by returning `false`. Add rows from its new `actions`, at the end of its header, or its `form`, the last row, a form of its own whose fields don't submit or stop the form around it, with its buttons in `formActions` and `submit` called as it's submitted; remove them from `rowActions`, which was `actions`; and check them with their fields' own checks, e.g. `validate`, or its `error`.

### Added

- RichEditor: tables, edited as rich text, a line in each cell, with a line between columns and around its edge, in an Editor too, as in Markdown, and each column aligned left, centre or right from its menu, as Markdown writes it; inserted from the toolbar, the Insert and slash menus. A handle on the edge of the hovered row and column, or the caret's, drags it to another place, as a TableEditor's row is, or moves it with the arrow keys; clicked or right-clicked, it selects it and opens its menu, to add a row or column either side of it, or delete it. A cell's right-click menu has both menus' items, and deletes the table.
- RichEditor: task lists, `- [ ]` and `- [x]`, from the toolbar, the Insert and slash menus, ctrl/⌘ ⇧ 9, or `[ ] ` typed at the start of a line. Their boxes, in a RichEditor and a Markdown, are drawn as a Checkbox's.
- RichEditor and Markdown: `==highlight==`, `~sub~` and `^sup^`, and `<kbd>`, `<mark>`, `<sub>` and `<sup>`, drawn as a highlight, subscript and superscript, and a key, as a Kbd is. A RichEditor holds them as formatting, rather than keeping their line as its source, formats them as they're typed, and writes them back in that syntax, or as their tags where it wouldn't be read, e.g. a subscript with a space in it, and `<kbd>`, which has none. Highlight, subscript and superscript are in the toolbar, with ctrl/⌘ ⇧ H, ctrl/⌘ , and ctrl/⌘ .
- RichEditor: the toolbar's buttons are grouped by kind, with a line between groups, in one line that scrolls across where it's too narrow; code blocks and tables are in it, Insert is fixed at its end, and Clear formatting, ctrl/⌘ \\, takes every mark off what's selected. Selected text has its marks' buttons over it.
- RichEditor and Markdown: emoji shortcodes, e.g. `:rocket:`, read as their emoji, and turned into it as they're typed in a RichEditor. They're written back as the emoji.
- RichEditor: a code block's language, picked in its corner, which it's coloured in, as a Code is; Comark is coloured as Markdown.
- RichEditor: Comark, in the text style, Insert and slash menus, with ctrl/⌘ alt M, turns a line into its source, e.g. `==this==` for a highlight, kept as it's written, as a callout is, e.g. for a component's markup.
- RichEditor: plain text pasted, e.g. from a Markdown file, is read as Markdown, and what's copied is written as it; formatted text pasted from a page is still read as it's formatted, and code as it is.
- RichEditor: a link or component clicked into, or a component or image selected, has buttons below it until the caret moves or the text changes: a link's address, to open, with buttons to edit and remove it, and a component's or image's to edit and remove it, which were in the toolbar.
- RichEditor: escape selects the block around the caret, then the one around that; ctrl/⌘ \` formats code, as ctrl/⌘ E does.
- Every component's props have doc comments, shown by editors as they're typed, with `@default` where there is one. The docs' props tables are read from them, so they're always what the types say.
- Shell: a fine grain on the app's background, behind its Sidebar and Page, and on a Sidebar opened over a narrow window, from `--fl-grain`; set it to `none` to turn it off.
- Modal: `shortcut`, which opens or closes it from anywhere in the app, any number of Modals each with their own, e.g. a Palette for the app's search or a form to add an issue, and `setOpen`, called with false as it's closed, in place of `onClose`, which is now optional.
- `splitDiff(patch)`: a unified diff with full context, e.g. git's, as each file's `current` and `incoming`, for a Code's `diff` or a CodeEditor's `merge`; `splitMerge(merged)`: a file with git's conflict markers as its two versions.
- TableEditor: `sort` and `setSort`, as a Table's, for the app to sort its rows, e.g. on a server; a column's `key` names it in a `Sort`, and `sort: true` makes its heading a button for `setSort`. Given them, the rows are in the app's order, so they can still be moved by hand, which clears the sort.
- Router: `param(name)` and `setParam(name, value)`, a query parameter of the address, set in place without a navigation, e.g. for the tab open in a Tabs.
- Sidebar: `collapsed`, `setCollapsed`, `width` and `setWidth`, for the app to keep whether it's collapsed and how wide it is, e.g. with its other settings; local storage keeps them otherwise, as before. On a narrow window, its open state is its own, so opening it over the page no longer changes whether it's collapsed on a wide one, and going from narrow to wide no longer leaves it expanded.
- `keepTheme(get, set)`: the app keeps the theme chosen, in place of local storage, and it's applied again as what `get` reads changes.
- ListEditor: a List whose rows can be moved, dragged by a handle or with its arrow keys, with `actions` at the end of its header, as an Editor's and a Frame's, and a `form` as its last row, with its buttons in `formActions`, as a TableEditor's. It takes `items` and `setItems`, and a ListRow for each, so what's in an item, and adding, editing and removing them, are the app's, e.g. each edited in a Dialog opened from its row, or blocks of different kinds added from a Menu.
- RichEditor, unstable, so its API may change in a minor release: formatted text, in an Editor: headings, lists, quotes, code, links, images and an app's own `components`, each edited in place, or through a dialog made from its `props`, a schema's fields, e.g. `{ tone: { type: "choice", label: "Tone", options } }`. Its Insert menu has every style, list and part, each with an icon, a description and its shortcut, and a component's own `description` and `icon`; typing `/` opens the same menu, filtered by what's typed after it. Its `value` is text in Comark, left as it was written until it's edited; or give it `json`, TipTap's, in place of `value`. TipTap is now a dependency, loaded when formatted text is first shown.
- Editor: a field like the rest, with `hideLabel`, `optional`, `hint`, `error` and `disabled`, around any number of CodeEditors and RichEditors, on a tab each, e.g. for a file each, or one text formatted and as its source. An error or a change left to resolve on any tab stops its form being submitted, where only the one shown did. They keep their own `value`, and it keeps which is shown, when they aren't given. CodeEditor has a `placeholder`.
- `toComark(json)` writes a RichEditor's `json` as Comark, Markdown with components, e.g. `::callout{tone="info"}`, and `fromComark(text, components)` reads it back. What a RichEditor can't hold, e.g. a table or front matter, is kept as its source. `@dragonwocky/float/comark` has both alone, for a server.
- Markdown: draws text written in Comark, Markdown with components, or any Markdown, as a RichEditor does, with the same `components`. Its parser is `comark`, which is now a dependency, loaded when it's first used. The text needn't be trusted. Its tables are drawn as a RichEditor's, with a line between columns and around the edge.
- `@dragonwocky/float/schema`: a form's fields as plain JSON, e.g. in a content collection's config, each `{ type, label, hint?, optional? }` of a type for every field float has, from `text` and `choice` to `rich`, `group` and `list`, and the values they're stored as. `read` reads what's stored, e.g. front matter, by the schema, `write` gives what to store without defaults, `check` finds what's wrong by each field's path, and `blank` gives a new value; `ValueOf<typeof schema>` is its type. It needs no browser.
- SchemaFields, unstable, so its API may change in a minor release, as may the schema's: a schema's fields, each the field float has for its type, in a Form or Dialog that owns saving them; a list's items in a TableEditor, or a ListEditor that edits each in a Dialog. A choice's options, a field's own `validate`, and your own controls are given by the field's path, so the schema stays JSON.
- Frame: files to read in one frame, on a tab each, with `tab`, `setTab`, and `actions` at the end of its header, which is drawn as a titled Surface's is. Its children are Codes, with an `icon` before their `name`, e.g. a tool's logo, and Views of anything else, e.g. a Markdown or a Table, which is drawn without its own frame there. An Editor takes them too, beside what's edited.
- Empty: why there's nothing to show and what to do about it, e.g. no results, a 404 or an error, with a `title`, and a large `icon`, a `description` and `actions`, e.g. in a ListEmpty or a TableEmpty.
- Modal: `pad`, its panel's padding, as a Surface's.
- KbdGroup: a shortcut's keys, side by side, e.g. `<KbdGroup keys={[mod, "K"]} />`, as Buttons, Palettes and Tooltips show them, now all 4px apart, where a Tooltip's were 2px. With `run`, a click runs them, as Shortcut did.
- SecretInput, Checkbox, Switch, Fieldset, TableEditor: `optional`, as every field takes, with "Optional" after the label: they take `FieldProps`, as Input does.
- DateInput and DateRangeInput: `time`, for a time on each day too, chosen in TimeInputs under the Calendar, as YYYY-MM-DDTHH:MM. Left empty, a time is all day, and the value is the day alone, as YYYY-MM-DD. A DateRangeInput on one day is all day until both its times are set, and can't end before it starts. Times are shown in 24 hours, as Time's are.
- MenuItems: `class`, for its width, in place of a column's 12rem at least, e.g. `min-w-0` for short items.
- Avatar: `size="large"`, 40px, beside a name and a line under it, e.g. a comment's author.
- Avatar: `size="small"`, 16px, an icon's size, e.g. a Profile among a Sidebar's links.
- PaletteEmpty: a Palette's child, shown when nothing matches what's typed, in place of "No results.", e.g. with a link to ask for what's missing. It only pads what it's given, as a ListEmpty does.
- ListEmpty, TableEmpty: without children, they say "Nothing to show."; a List with no rows shows one, as a Table does.
- Button: `current`, for the current of a set, e.g. a page's number, drawn as a pressed one is and announced as current.
- Fieldset: several fields under one name, e.g. an address's or a set of checkboxes, named by a legend drawn as a heading; its `hint`, under the legend, and `error` describe them all, and `disabled` disables them.
- TimeInput: a field for a time of day, always in 24 hours, as HH:MM, whatever the reader's clock: typed, as 09:30, 0930, 930 or 9:30, or picked from its clock button's list of times; `value` as HH:MM, undefined when empty, `min`, `max` and `step` in minutes, which it won't set a time outside, and a `placeholder`.
- Locale: the words float shows and reads out itself, e.g. Close, Previous month and Loading, set for an app's own language by wrapping it, or part of it, in `<Locale value={{ ... }}>`, a partial `Words`; any left out are the ones around it, or English. `english` has them all, which the Locale page lists, and `useLocale` reads them for an app's own components. Its `lang`, e.g. `"fr"`, sets the language dates and file sizes are written in, and the day a Calendar's week starts on; they're in the browser's without it.
- Motion: `reduce-motion` on the root, for an in-app setting, turns float's movement off as `prefers-reduced-motion` does, and `motion-safe:`, `motion-reduce:` and `duration` follow it.
- Progress: `value` can be left out while it's unknown, e.g. before an upload's size is: a short bar slides across, or the track is faintly filled for reduced motion.
- Modal: `labelledBy` and `describedBy`, the ids of what in it names and describes it, and `role="alertdialog"`.
- Button: `loading`, a Spinner over what's in it, which keeps its width, read out as busy, and ignoring clicks while it keeps focus.
- AvatarGroup: Avatars overlapping in a row, each cut away where the next overlaps it, with how many more than `max` there are, read out as its `label`.
- Badge: `href`, making it a link, e.g. to everything with that label.
- ControlGroup: `orientation="vertical"`, a column, e.g. a toolbar down a canvas's side.
- Select: an option's `group`, listing it under that heading with the rest of its group, as a Menu's groups are.
- Toaster: a toast's `action`, a button beside its message, e.g. Undo, which closes it once clicked; `duration`, closing it after that long, paused while it's hovered or focused; and `toast.promise(promise, { loading, success, error })`, with a Spinner until it's settled, then what came of it.
- Table: a `caption` under it, e.g. a count; and for a column, `align: "end"`, lining its heading and cells up on the right, `heading`, drawn in place of its label, e.g. a Checkbox that selects every row, and `footer`, its cell in a row under the rest, e.g. a total.
- Tabs: `orientation="vertical"`, a column beside the panel, moved through with the up and down arrow keys; a tab's `icon`, before its label; and `disabled` tabs, shown but skipped.
- ContextMenu: a Menu's items, in its ContextMenuItems, opened where its ContextMenuTrigger, e.g. around a row, is right-clicked or long-pressed, or under it by the context menu key or Shift+F10.
- MenuItems, ContextMenuItems: `orientation="horizontal"`, a row, e.g. a toolbar's toggles, moved through with the left and right arrow keys. In a row, an icon's item is square, a ticked one is filled and the focused one outlined, a shortcut is in its item's tooltip, a Separator runs up and down, and a submenu opens below its item.
- Menu: a Menu among its items is a submenu, opened at their side, and by the right arrow key; a Button with `pressed` is an item that's ticked or not; typing an item's first letters jumps to it.
- ScrollArea: a box that scrolls, with thin bars over its edge rather than beside it, shown while it's hovered, focused or scrolled, or `show="always"`; they're dragged, or clicked to page. `orientation` is `vertical`, `horizontal` or `both`, and a `label` makes it a stop for Tab. `class` sizes it, by a height or a max height; `viewport` and `content` style what scrolls and what's in it, and `ref`, `role`, `onScroll` and other attributes go on what scrolls. It keeps the wheel only along a way it overflows, so a wheel down over a wide Table scrolls the page.
- AspectRatio: a box kept to a `ratio` of width to height, e.g. `16 / 9`, which what's in it fills, a picture cropped to it.
- Meter: a measure within a known range, e.g. disk use or a quota, drawn as Progress is; with `low`, `high` and `optimum`, as a native meter, it's green in the best range, yellow next to it and red across from it.
- Surface: `inverse`, in the other theme, with everything in it drawn to match.
- Surface: `actions`, at the end of its title's header.
- Popover: anything, in its PopoverContent, e.g. filters or a short form, opened beside its PopoverTrigger, a Button. Menu, Select, TagInput and the date fields open in the same popup, so they look and move alike.
- Spinner: an icon that spins while something loads, e.g. in a Button or an Input's suffix.
- Input: components as a `prefix` or `suffix`, e.g. a Spinner or a small Button, 6px from the box's edge.
- Fields: `optional`, with "Optional" after the label; an error is marked with an icon.
- Notice: `dismissable`, with a close button that hides it, and `onDismiss`.
- Modal: `dismissable={false}`, closed only by what's in it.
- Calendar, DateInput, DateRangeInput: the month and year are picked from lists, and `min` and `max` disable the days outside them. DateInput and DateRangeInput take a `hint`, `error` and `optional`.
- Menu: a MenuGroup puts its items under its `label`, as a Palette's sections, and a Button among them shows its `shortcut`'s keys at its end.
- Separator: a line across, between groups of things, e.g. a Menu's items.
- Tooltip: `side="left"`.

- Toaster: a toast's `description` goes under its message, which is then its title, spaced and coloured as a Notice's; `dismissable: false` drops its close button.
- Dialog: a form in a Modal, with its title, in the display font, a description, a close button, which `dismissable={false}` hides, along with closing on a click outside or Escape, and actions on its panel, e.g. to rename or confirm a delete.

- Calendar: a month of days in view, to pick one day, with `setValue`, or a range, with `setFrom` and `setTo`. DateInput and DateRangeInput open one.

- `fl-on-accent`: black or white, whichever reads better on the accent, for marks on it, such as a checked box's tick.
- Button: `variant`, one of `accent`, `secondary`, `ghost` (the default) or `danger`; `size="small"`, 28px tall rather than 40px; `label`, for an icon alone; and `pressed`, which makes it a toggle.
- ControlGroup: Buttons, Inputs and Selects joined into one, with only its outer corners rounded, named by its `label`.
- Dot: children, which it marks on their bottom-right corner; hovering any of them shows its label.
- Section: `natural`, to keep its own height and scroll freely, rather than being at least as tall as the Page and snapped to.
- Surface: `title` and `description`, a header ruled off above what's in it, e.g. to frame a demo.
- `seenSection()`, the `id` of the Page's Section across its middle, or the last at the bottom. A Sidebar `Item` whose `href` points to a Section, e.g. `/#billing`, is current while that Section is in view, and the sidebar keeps it scrolled into view.

### Changed

- Canvas: zoom to fit shows corners framing what's on the canvas, rather than arrows, which read as full screen.
- Theming: `--fl-base` follows `--fl-accent` unless it's set, so an app sets its accent alone and the neutrals are tinted to match, as faintly as Tailwind's own greys. Set `--fl-base` for greys of another hue. float's own neutrals are tinted green, its accent's hue, rather than blue.
- Surface: a `title`'s header is drawn as a Frame's is, on the header fill, 44px tall and inset 16px rather than 24px, with its `actions` centred in it.
- TableEditor, ListEditor: a Select or a DateInput in a row is drawn bare, as an Input is, the row drawing its focus and error. A ListEditor's row is hovered as a whole, its handle too, when it opens something.
- CodeEditor: a change to resolve has Keep current and Keep incoming on its markers, each keeping the side under it, in place of the toolbar's buttons for the change at the caret.
- Input: a url has a link icon at its start, and a number a #, unless it's given a `prefix`. A number has no stepper, which was too small to press; the arrow keys still step it.
- Icon: sizes an `<img>` as it does an `<svg>`, e.g. a logo on a Code's file tab.
- Body text is Funnel Sans, where it was Inter, bundled as `@fontsource-variable/funnel-sans`, and code is Geist Mono, where it was the system's monospace font, bundled as `@fontsource-variable/geist-mono`. A chosen option's tick, in a Select or a menu, is an icon, where it was a "✓".
- Pagination: the current page's background slides to the page chosen, as Tabs' and Segmented's do.
- TableEditor: quick with many rows: selecting looks each row up once, rather than searching, and typing in one row doesn't redraw the others' fields or check them again.
- Menu: a ticked item's tick is at its end, in the accent, as a Select's chosen option's is, where it was before its label. A shortcut, there and in a Palette, stands well clear of its label.
- Dot: on what it marks, it sits in its corner, so it's on the edge of a round Avatar, where it was centred on the corner.
- Float's own parts are drawn with its components: Canvas's zoom controls are a column of Buttons, zoom in above zoom out and zoom to fit, Pagination's pages are Buttons and the DateInput and Select triggers are drawn as an Input is.
- Fields: their text starts `--fl-inset`, 16px, inside their box, as a Table cell's does, where it was a pixel further in, past their border: Input, Textarea, Select, TagInput and the date fields.
- Sidebar: its footer, the theme and collapse buttons and its `footer`, is under its scrolling links, so they and their scrollbar stop above it, where they ran on under it.
- Sidebar: padded 8px more on each side, so the accent bar beside the current link is 14px from the window's edge, where it was 6px, and the links and buttons are clear of the page and of their scrollbar; collapsed, its rail is 72px wide, where it was 56px.
- TableEditor: its checkboxes and buttons are 16px from its edges, as in a Table, where they were 3 to 11px. A row's drag handle is inside the table, at the start of the row, where it sat outside it to its left, so the table needs no room there. The table is as wide as it's given, rather than as its fields' widest, and scrolls sideways only below its least width.
- ScrollArea: its bars show while its own box is hovered or focused, not any ScrollArea it's in, e.g. the Page.
- Segmented: 40px tall, as other fields are, with its options padded 16px across, where it was 34px with 12px.
- Theme: `--fl-selected` is twice as strong, 10% of the text where it was 5%, so what's chosen or highlighted is seen at a glance, e.g. a menu's focused item, the current page, a pressed Button, a Progress's track or a Skeleton's bones. In forced colours, a highlighted row of a Menu, Select, TagInput or Palette is outlined, where it showed nothing.
- Fields are filled, without an edge, as the page has edges enough in its cards, tables and lists: Input, Textarea, Select, TagInput, DateInput and Segmented, alone or in a ControlGroup. An invalid one's edge is red, as before. Theme: a new `--fl-control`, about 2:1 on any surface, edges FileDrop and unchecked Checkboxes, Radios and Switches, where they used the card's `--fl-border`, at about 1.2:1, and fields with `prefers-contrast: more`. With `prefers-contrast: more`, every border is as strong as a control's, controls' as the muted text, and highlights stronger still.
- Avatar: without a picture, the initials of someone's first and last names, where it was one initial. AvatarGroup overlaps them by 3px, clear of their initials.
- Fields: a hint stays with an error, under it, and the field is described by both, where the error took the hint's place, e.g. hiding a password's rules once it was wrong.
- Tabs: only the chosen tab is a stop for Tab, as the ARIA tabs pattern has it, where each was; arrow keys move between them.
- Calendar, DateInput, DateRangeInput: the days are a grid, one stop for Tab, moved through with the arrow keys, Page Up and Down for months, with Shift for years, and Home and End for the week's ends, where each day was a stop of its own; the month in view is read out as it changes. The week starts on the day it does where the page is read, e.g. Monday in Australia, where it was always Sunday.
- Tooltip: wraps past 240px, where it ran on in one line, off a narrow screen.
- Dialog: named and described by its title and description, where it was named by an `aria-label` of its title and had no description; one that isn't `dismissable` is an alert dialog.
- Checkbox: a `mixed` one has a dash, where it was filled without a mark.
- Checkbox, Radios: in forced colours, e.g. Windows High Contrast, they're the browser's own, so checked and unchecked differ, where both were drawn alike.
- Button: pressed in while held; `secondary` has its own text colour, rather than the colour around it.
- Heading: level 2 is in the display font; level 3 is in the text's colour, not muted.
- Button: a pressed `secondary` one is filled more, where it was filled less than one that isn't.
- Select: opens with its chosen option centred, e.g. a year among a century's.

- Toasts: 360px wide, from 320px. Their close button is read out as Dismiss, as a Notice's is.
- Tabs: padded as a Button, 40px tall.
- Palette: an item's `group` is a section, under a heading of its name, in the order each first appears, where it was a label at the end of its row. Name groups as headings, e.g. "Pages". `variant="compact"` keeps the label at the end of each row, in the order found.

- Modal: the page behind it is blurred, as well as dimmed.

- DateInput, DateRangeInput: today is filled as a secondary Button, where it had an accent ring.
- `fl-on-tint` and `fl-on-accent` are white while white keeps 3:1, else black, as APCA has it, where WCAG 2's ratio, and `contrast-color()`, picked black on mid tones such as the light accent.

- Select, TagInput: their dropdowns are drawn as a Palette is: options 36px tall, 12px in, with 9px corners, highlighted with `fl-selected`, in a dropdown padded 7px. A Select's filter is a Palette's field, without its search icon, and typed in the page's font, where it was monospaced.
- Menu: its items are drawn as a Palette's rows too, in a dropdown padded as a Select's; a danger one is red, and tinted red, as a danger Button is, when hovered or focused.
- Tooltip: hidden while its trigger has something open, e.g. a MenuTrigger.
- Select: where the browser can't style a select, e.g. Firefox, it's a button and a listbox drawn as the styled one, with its filter, ticks and Select all, where it was the browser's own list. Typed into, closed or open, it jumps to the next option starting with what's typed, or filters from the first letter, as the styled one does.

- Field, and the controls that use it: a label, hint and error are 14px, as the field's text is, where they were 12px. A Radios option's description too.

- Dark mode: `fl-raised` is closer to `fl-canvas`, 34% of the neutral rather than 38%, so cards and fields stand out a little less.
- Input: a colour's swatch shows a pipette, so it reads as something to pick from, in black or white, whichever is clearer on it.
- Button: 40px tall, as a field is, with 16px either side, and an accent one has no border.
- Input, Select, TagInput, DateInput, Textarea: roomier, 40px tall, Textarea aside, and padded 16px either side. They're filled as a secondary Button is, with a faint border, where light mode filled them `fl-raised` and dark mode left them bare. TableEditor's rows are as tall, to fit them.
- Checkbox, Radios, Switch: a little bigger: a box 18px, a radio 20px, as tall as a switch, which is 36 by 20px. Their label is 12px from them, not 8px. Off, they've no fill until hovered, where light mode filled them `fl-raised`; on, they're filled with the accent itself and have no border, where they had an accent ring. A checked radio has a 12px dot in its middle, 3px in from its edge, as a switch's 12px knob is.
- Heading, Title: larger and heavier: a title and level 1 are 30px bold, level 2 20px and level 3 18px, both semibold.
- Section: 24px between its heading and what's in it.

### Fixed

- Any accent is readable as 14px text on every surface, in either theme, the default teal included, which fell to 3.9:1 in light mode: its WCAG luminance is capped in light mode and floored in dark, rather than its OKLCH lightness, which let greens, cyans and yellows through too light and deep blues and purples too dark. In light mode its hue is kept but it's a little darker, as is the tint behind what's chosen; in dark mode a deep one is mixed with white.
- Menu: a long one, e.g. a RichEditor's Insert menu, opens on whichever side of its trigger has more room and scrolls within it, rather than being pushed over its trigger.
- Form: a `type="reset"` Button, e.g. a Dialog's Cancel, closes the Dialog or Modal it's in, as the Dialog's docs said, rather than only clearing its fields.
- An icon beside text in a field or Button, e.g. a DateInput's calendar, is no longer a pixel off it under a label: each is drawn on its own layer, on a whole pixel.
- Form: a TableEditor, Table, List, Code, Frame or Editor at its foot is rounded as the Dialog or Surface it's in is, so its focus outline isn't cut off at the corners. One with a hint or error under it keeps the Form's padding below that, where the hint sat against the edge.
- Menu: its items don't submit the form they're in.
- Code, CodeEditor: in Safari, their highlighting no longer colours text elsewhere on the page, e.g. the Sidebar's theme.
- Shell: iOS no longer zooms in on a field as it's focused, e.g. a Palette's as it opens. People can still pinch to zoom, there and on Android.
- Sidebar: on a narrow window's bar, the theme's button is as wide as the others in Safari, so it's as close to those beside it, and doesn't take their touches.
- ControlGroup and Section: they find their last member, or section, without `:has()` on what follows it, which made the browser restyle and lay out everything near them on each change, e.g. 300ms a keystroke beside a TableEditor of 2,000 rows.
- TableEditor: quick with many rows: each row is laid out on its own, so a change to one doesn't lay out the rest, and selecting or dragging a row redraws only the rows it changes. Its columns follow changes to them. Rows off screen aren't laid out until they're scrolled to. A column's `width` can't be sized by what's in it, e.g. `auto`.
- Select: one with a placeholder or a disabled option no longer looks disabled. A field's box fades for a disabled `<input>` inside it, not for any disabled element, which a select's options are.
- Code: focused, its whole card is outlined, rather than only its lines.
- Code, CodeEditor: without a name, the copy button is centred on the first line, where it sat 2px above it.
- Code, CodeEditor: a mark named as a token, e.g. `class`, draws over that token, where it took the token's priority and could vanish under it, e.g. inside a string.
- CodeEditor: a lone `=======` line isn't a change left unresolved, so Markdown with a heading underlined by one can be saved; a stray `>>>>>>>` still is.
- FileDrop: `variant="compact"` is 40px tall and padded 16px, as a field is, where it was 32px.
- Calendar, DateInput, DateRangeInput: today is worked out as they're drawn, so a page left open past midnight moves on.
- Dot: a label's tooltip stays open while it's hovered, so the pointer can move onto it.
- Tabs: a reload, or a link to a tab's `#id`, scrolls to its tab, which has that id, where it had none to scroll to.
- DateInput, DateRangeInput: a chosen day's number is `fl-on-accent`, where it had the text's colour, which could read poorly on the accent.

- TableEditor: filled buttons in its rows keep their fill, which its bare fields' styles took away.
- Section: its arrows step only through the sections beside it, not those inside it, e.g. an example's.
- `navigate()` scrolls to a `#hash` on the same page, even if it's already in the address.
- Page: it stays on the `#hash` it opened at while the content above it changes size.
- Title: the tab's title doesn't repeat the site's name when the page's title is the same, e.g. "Float" rather than "Float – Float".
- Sidebar: the current link is scrolled clear of the footer when the page loads.
- Code: a diff's `+` and `-` sit beside its lines, not over their first character.

## 0.3.1 (2026-12-10)

### Added

- Profile: `items`, a menu it opens, e.g. of their account's actions, with a Menu's keys and semantics.
- Menu: its `items` can be Buttons too, drawn as its items, which close it once clicked, e.g. a link, or a danger or disabled Button.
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
