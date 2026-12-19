import { BellIcon } from "@solar-icons/solid-v2/bold/bell";
import { CursorIcon } from "@solar-icons/solid-v2/bold/cursor";
import { LayersIcon } from "@solar-icons/solid-v2/bold/layers";
import { ListIcon } from "@solar-icons/solid-v2/bold/list";
import { Palette2Icon } from "@solar-icons/solid-v2/bold/palette-2";
import { PenNewSquareIcon } from "@solar-icons/solid-v2/bold/pen-new-square";
import { RocketIcon } from "@solar-icons/solid-v2/bold/rocket";
import { SidebarIcon } from "@solar-icons/solid-v2/bold/sidebar";
import { TextFieldIcon } from "@solar-icons/solid-v2/bold/text-field";
import { TextSquareIcon } from "@solar-icons/solid-v2/bold/text-square";
import { WidgetIcon } from "@solar-icons/solid-v2/bold/widget";
import type { Component } from "solid-js";

import Editors from "./quick-start/Editors";
import Install from "./quick-start/Install";
import Theming from "./quick-start/Theming";

// a part of float, read as a guide, which links to its pages in the reference. a guide as text is
// blocks split at blank lines, as Guide reads them; next: where to go after it, a list item each
type Topic = {
  name: string;
  description: string;
  icon: Component;
  guide: Component | string;
  // its guide shows its examples itself, among its text
  inline?: boolean;
  next: string[];
};

const topics: Topic[] = [
  {
    name: "Install",
    description: "Float is a layered design system for apps and docs.",
    icon: RocketIcon,
    guide: Install,
    next: [
      "Build your app's frame with the [Shell](/quick-start/shell).",
      "Set your colours in [Theming](/quick-start/theming).",
      "Lay out a page with [Layout](/quick-start/layout).",
    ],
  },
  {
    name: "Shell",
    description: "The app's frame, its pages, and how they're reached.",
    icon: SidebarIcon,
    guide: `Float gives you an app's frame in three components, and routes its pages without a reload.

## The frame

### Shell

The [Shell](/reference/shell) is the app's root, in the colours of the theme chosen. Render it once, around everything else.

### Sidebar

The [Sidebar](/reference/sidebar) holds the app's links, in [SidebarGroups](/reference/sidebargroup) of [SidebarItems](/reference/sidebaritem). It collapses to icons, and can be resized.

### Page

The [Page](/reference/page) holds what's shown, beside the Sidebar, and scrolls on its own.

## Pages

### Routes

Each page is a [Route](/reference/route) in the Page, shown when the URL matches its pattern. Links are plain \`<a href>\`s, routed without a reload.

### Titles

Start each page with a [Title](/reference/title): its heading, the pages it's under, and its actions.

### Moving in code

Go somewhere with \`navigate()\`, and keep what's chosen in a page in its URL with \`param\` and \`setParam\`, from the [router](/utilities/router). While a page has unsaved changes, \`beforeNavigate()\` asks before it's left.

## Within a page

Show views of one thing with [Tabs](/reference/tabs), step through a long page in [Sections](/reference/section), and split a long list into pages with [Pagination](/reference/pagination).`,
    next: [
      "Lay out what's on a page with [Layout](/quick-start/layout).",
      "Find pages and run commands by typing with a [Palette](/quick-start/controls).",
    ],
  },
  {
    name: "Theming",
    description:
      "Every colour is worked out from an accent, and a base, which tints the neutrals and follows the accent unless it's set.",
    icon: Palette2Icon,
    guide: Theming,
    next: [
      "Read and choose the theme from code with [theme](/utilities/theme).",
      "Translate float's own words with [locale](/utilities/locale).",
    ],
  },
  {
    name: "Layout",
    description: "Space, cards and scrolling.",
    icon: WidgetIcon,
    guide: `Float's components have no margins of their own: you space them with Stacks, and group them on cards.

## Space

### Stack

A [Stack](/reference/stack) lays components out down or across. Its gap says how related they are, from \`related\` to \`section\`, and is all the space between them.

### Separator

A [Separator](/reference/separator) divides groups where space alone won't do.

## Cards

### Surface

A [Surface](/reference/surface) is a card for a group of content, or an overlay above the page. Give it a \`title\` for a header with actions.

### AspectRatio

An [AspectRatio](/reference/aspectratio) keeps a picture's shape before it loads, so the page doesn't jump.

## Scrolling

### ScrollArea

Anything that scrolls goes in a [ScrollArea](/reference/scrollarea), with thin bars drawn over its edge.

### Canvas

A [Canvas](/reference/canvas) spreads items over a surface that scrolls both ways, and zooms.`,
    next: [
      "Set text and code in what you've laid out with [Content](/quick-start/content).",
      "Show lists and tables with [Collections](/quick-start/collections).",
    ],
  },
  {
    name: "Content",
    description: "Text, icons, code and Markdown.",
    icon: TextSquareIcon,
    guide: `Float sets text, icons and code in one type scale, so everything you write reads alike.

## Text

### Heading and Text

Outline a page with [Headings](/reference/heading), and write paragraphs with [Text](/reference/text). Put each heading in a Stack with what it introduces.

### Links and lists

Link within a sentence with a [Link](/reference/link). Write points with [Bulleted](/reference/bulleted), and steps with [Numbered](/reference/numbered).

### Icon

An [Icon](/reference/icon) takes its text's size and colour, and sits on its first line.

## Code and Markdown

### Code

[Code](/reference/code) shows a block of code, highlighted, with a button to copy it. Put files that go together in a [Frame](/reference/frame).

### Markdown

[Markdown](/reference/markdown) draws text people write as float's own text, with your components in it.`,
    next: [
      "Show keys and shortcuts with [Controls](/quick-start/controls).",
      "Let people write code and formatted text with [Editors](/quick-start/editors).",
    ],
  },
  {
    name: "Collections",
    description: "Lists and tables of things, the people in them, their states, and editing them.",
    icon: ListIcon,
    guide: `Float shows many of a thing as a List or a Table, and says when there's nothing to show.

## Lists and tables

### List

A [List](/reference/list) holds things to open or act on, a [ListRow](/reference/listrow) each.

### Table

A [Table](/reference/table) compares values across rows, under labelled [Columns](/reference/column) you can sort.

### Empty

An [Empty](/reference/empty) says why there's nothing to show, and what to do about it. Put one in a [ListEmpty](/reference/listempty) or [TableEmpty](/reference/tableempty).

## People and states

### Avatar and Profile

An [Avatar](/reference/avatar) shows someone's picture, or their initials. A [Profile](/reference/profile) shows who's signed in.

### Badge and Dot

A [Badge](/reference/badge) labels an item's state or kind, and a [Dot](/reference/dot) marks it at a glance.

## Editing

### TableEditor

A [TableEditor](/reference/tableeditor) edits rows of the same fields in place, under [EditorColumns](/reference/editorcolumn), with a row to add one. Rows can be sorted, and reordered by hand.

### ListEditor

A [ListEditor](/reference/listeditor) holds items in an order people set, each edited however suits it, e.g. in a Dialog.`,
    next: [
      "Find what's in a list with a [Search](/quick-start/forms).",
      "Show what's loading in a List with a [Skeleton](/quick-start/feedback).",
    ],
  },
  {
    name: "Controls",
    description: "Buttons, menus, and the shortcuts that press them.",
    icon: CursorIcon,
    guide: `Float's controls do something, or go somewhere, and show the keys that press them.

## Buttons

### Button

A [Button](/reference/button) runs an action, or links with an \`href\`. With a \`label\`, it's only an icon, named in its tooltip.

### ControlGroup

A [ControlGroup](/reference/controlgroup) joins controls that belong together into one.

## Menus

### Menu and ContextMenu

A [Menu](/reference/menu) holds actions that would crowd a view, opened by a Button. A [ContextMenu](/reference/contextmenu) opens the same where something is right-clicked.

### Palette

A [Palette](/reference/palette) finds pages and runs commands by typing.

## Shortcuts

Buttons and a Palette's items show their own keys. Show keys elsewhere with a [KbdGroup](/reference/kbdgroup), which runs them when clicked with \`run\`, and add your own with [shortcuts](/utilities/shortcuts).`,
    next: [
      "Open more above the page with [Overlays](/quick-start/overlays).",
      "Ask for what's needed with [Forms](/quick-start/forms).",
    ],
  },
  {
    name: "Overlays",
    description: "What opens above the page.",
    icon: LayersIcon,
    guide: `Float opens what's needed now above the page, and closes it when it's done.

### Modal

A [Modal](/reference/modal) holds attention until it's closed, e.g. a preview.

### Dialog

A [Dialog](/reference/dialog) is a Modal for a short form, e.g. confirming a delete.

### Popover

A [Popover](/reference/popover) opens something small beside a Button, e.g. a few filters, and closes on a click outside.

### Tooltip

A [Tooltip](/reference/tooltip) labels a button or link on hover or focus.`,
    next: [
      "Put a form in a Dialog with [Forms](/quick-start/forms).",
      "Say what just happened with a toast, from [Feedback](/quick-start/feedback).",
    ],
  },
  {
    name: "Forms",
    description: "Fields typed into, chosen from, and saved together.",
    icon: TextFieldIcon,
    guide: `Float's fields share their label, hint and error, and a Form waits for what's submitted to be saved.

## Forms

### Form

A [Form](/reference/form) holds fields and their actions, and can't be submitted while a field has an error.

### Fieldset and Field

A [Fieldset](/reference/fieldset) groups fields answered together. A [Field](/reference/field) gives a control of your own a label, hint and error.

## Fields

### Text

Use an [Input](/reference/input) for a line, a [Textarea](/reference/textarea) for more, a [SecretInput](/reference/secretinput) for a key, and a [Search](/reference/search) to filter. Choose files with a [FileDrop](/reference/filedrop).

### Choices

Use a [Switch](/reference/switch) for a setting that applies at once, and a [Checkbox](/reference/checkbox) for one saved with the form. Pick one of a few with [Radios](/reference/radios) or a [Segmented](/reference/segmented), and of many with a [Select](/reference/select). Add tags with a [TagInput](/reference/taginput), and a number with a [Slider](/reference/slider).

### Dates and times

Pick a day with a [DateInput](/reference/dateinput), a span with a [DateRangeInput](/reference/daterangeinput), and a time with a [TimeInput](/reference/timeinput). Show the days in view with a [Calendar](/reference/calendar).

## From a schema

Where fields are set by data, e.g. a content collection's config, write them as a [schema](/utilities/schema), and draw them with [SchemaFields](/reference/schemafields): each field is the one above for its type, and is stored as plain JSON.`,
    next: [
      "Edit code and formatted text with [Editors](/quick-start/editors).",
      "Open a form above the page in a [Dialog](/quick-start/overlays).",
    ],
  },
  {
    name: "Editors",
    description: "Code and formatted text, written in a frame of their own.",
    icon: PenNewSquareIcon,
    guide: Editors,
    inline: true,
    next: [
      "Draw what's written with [Markdown](/reference/markdown).",
      "Store it as Comark with [comark](/utilities/comark).",
    ],
  },
  {
    name: "Feedback",
    description: "What's true, what just happened, and how far along it is.",
    icon: BellIcon,
    guide: `Float tells people what's going on: what stays true, what just happened, and how long to wait.

## Messages

### Notice

A [Notice](/reference/notice) says what stays true until something changes, in place, e.g. a failed sync.

### Toaster

A toast, from the [Toaster](/reference/toaster), says what just happened, e.g. that a change was saved.

## Waiting

### Spinner and Skeleton

A [Spinner](/reference/spinner) shows a short wait. A [Skeleton](/reference/skeleton) draws what's coming while it loads.

### Progress and Meter

[Progress](/reference/progress) shows how far along a task is, and a [Meter](/reference/meter) how much of something is used.`,
    next: [
      "Show a toast once a [Form](/quick-start/forms) is saved.",
      "Show what's loading in a [List](/quick-start/collections).",
    ],
  },
];

export { topics, type Topic };
