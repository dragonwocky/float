import { createContext, useContext, type ParentProps } from "solid-js";

import { checkWords } from "./schema";

// a label's first letter in lowercase, unless its first word has another capital or a digit, as an
// acronym or name can, e.g. "API key", "GitHub token" or "S3 key"
const midSentence = (label: string) =>
  label.replace(/^\p{Lu}(?!\S*[\p{Lu}\d])/u, (letter) => letter.toLowerCase());

// every word float shows or reads out itself, in English; an app sets its own with Locale
const english = {
  // dates and file sizes are written in it, as a BCP 47 tag, e.g. "fr"; the browser's if unset
  lang: undefined as string | undefined,
  // Spinner, Skeleton
  loading: "Loading",
  // Dialog
  close: "Close",
  // Notice, toasts, as both are dismissable
  dismiss: "Dismiss",
  // a field that isn't required
  optional: "Optional",
  // what schema's check says is wrong with a field
  ...checkWords,
  // SchemaFields' lists, each item by its number from 1, and a file field's stored files
  addTo: (list: string) => `Add to ${midSentence(list)}`,
  item: (n: number) => `Item ${n}`,
  removeItem: (n: number) => `Remove item ${n}`,
  ofItem: (field: string, n: number) => `${field} of item ${n}`,
  stored: (names: string) => `Stored: ${names}`,
  // Toaster's region
  notifications: "Notifications",
  // Title
  breadcrumbs: "Breadcrumbs",
  // Calendar
  month: "Month",
  year: "Year",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  // DateInput, DateRangeInput
  anyDate: "Any date",
  clearDate: "Clear date",
  clearDates: "Clear dates",
  time: "Time",
  startTime: "Start time",
  endTime: "End time",
  // a Time left empty
  allDay: "All day",
  // Time
  chooseTime: "Choose time",
  timeFormat: "Enter a time as HH:MM",
  timeFrom: (time: string) => `Choose ${time} or later`,
  timeUntil: (time: string) => `Choose ${time} or earlier`,
  timeStep: (step: number) => `Choose a time in steps of ${step} minutes`,
  // Pagination
  previousPage: "Previous page",
  nextPage: "Next page",
  page: (page: number) => `Page ${page}`,
  // Section
  previousSection: "Previous section",
  nextSection: "Next section",
  // Search
  clearSearch: "Clear search",
  // Secret
  reveal: (label: string) => `Reveal ${midSentence(label)}`,
  hide: (label: string) => `Hide ${midSentence(label)}`,
  // Select, and SchemaFields' before one's chosen
  choose: "Choose one",
  filterOptions: "Filter options",
  typeToFilter: "Type to filter...",
  none: "None",
  selectAll: "Select all",
  clearAll: "Clear all",
  clear: (label: string) => `Clear ${midSentence(label)}`,
  // TagInput's tags, FileDrop's files
  remove: (name: string) => `Remove ${name}`,
  // FileDrop
  chooseFiles: (multiple: boolean) => (multiple ? "Choose files" : "Choose a file"),
  dropFiles: (multiple: boolean) => (multiple ? "Drop files here, or" : "Drop a file here, or"),
  browse: "browse",
  // Palette
  searchCommands: "Search commands",
  typeACommand: "Type a command or search...",
  noResults: "No results.",
  // TableEmpty, ListEmpty, Select
  nothingToShow: "Nothing to show.",
  // Table's sortable headings
  sortBy: (label: string, order?: "ascending" | "descending") =>
    `Sort by ${midSentence(label)}${order ? `, ${order}` : ""}`,
  // TableEditor, ListEditor, and a RichEditor table's handles for moveRow and moveColumn
  selectAllRows: "Select all rows",
  selected: (count: number) => `${count} selected`,
  moveRow: (row: number) => `Move row ${row}`,
  moveColumn: (column: number) => `Move column ${column}`,
  selectRow: (row: number) => `Select row ${row}`,
  // Sidebar
  theme: "Theme",
  lightTheme: "Light theme",
  darkTheme: "Dark theme",
  systemTheme: "System theme",
  sidebar: "Sidebar",
  main: "Main",
  collapseSidebar: "Collapse sidebar",
  expandSidebar: "Expand sidebar",
  resizeSidebar: "Resize sidebar",
  dragToResize: "Drag to resize",
  clickToExpand: "Click to expand",
  clickToCollapse: "Click to collapse",
  // Canvas
  zoom: "Zoom",
  zoomToFit: "Zoom to fit",
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  zoomable: (label: string) => `${label}, zoomable`,
  // Code, CodeEditor
  copy: "Copy",
  copyDiff: "Copy diff",
  copied: "Copied",
  copyFailed: "Couldn't copy",
  codeActions: "Code actions",
  showDiff: "Show diff",
  hideDiff: "Hide diff",
  tooMuchChanged: "Too much changed to compare.",
  resolveChanges: "Resolve changes",
  resolveChangesDetail:
    "Keep one side, or edit them into one, then remove its `<<<<<<<`, `=======` and `>>>>>>>` lines.",
  // on a change's markers, keeping the side under one: current, as it was, above =======, and
  // incoming, the change, below
  keepCurrent: "Keep current",
  keepIncoming: "Keep incoming",
  // read out, with the lines kept, or the change's line where that side has none
  keepSide: (keep: string, from: number, to: number) =>
    from > to
      ? `${keep}, without the lines at line ${from - 1}`
      : `${keep}, ${from === to ? `line ${from}` : `lines ${from} to ${to}`}`,
  // why an Editor's form can't be submitted
  resolveFirst: (count: number) =>
    `Resolve ${count === 1 ? "the change" : `all ${count} changes`} first.`,
  fixFirst: (count: number) => `Fix ${count === 1 ? "the error" : `all ${count} errors`} first.`,
  // a RichEditor's formatted text
  formatting: "Formatting",
  textStyle: "Text style",
  paragraph: "Text",
  heading: (level: number) => `Heading ${level}`,
  codeBlock: "Code block",
  // a code block's, which it's coloured in
  language: "Language",
  plainText: "Plain text",
  // a part kept as its source, e.g. a callout
  comark: "Comark",
  bold: "Bold",
  italic: "Italic",
  strikethrough: "Strikethrough",
  highlight: "Highlight",
  subscript: "Subscript",
  superscript: "Superscript",
  code: "Code",
  link: "Link",
  clearFormatting: "Clear formatting",
  bulletedList: "Bulleted list",
  numberedList: "Numbered list",
  taskList: "Task list",
  quote: "Quote",
  table: "Table",
  // a table row's and column's handles, and their menus
  row: "Row",
  column: "Column",
  rowAbove: "Add a row above",
  rowBelow: "Add a row below",
  columnBefore: "Add a column before",
  columnAfter: "Add a column after",
  deleteRow: "Delete the row",
  deleteColumn: "Delete the column",
  alignLeft: "Align left",
  alignCenter: "Align center",
  alignRight: "Align right",
  deleteTable: "Delete the table",
  insert: "Insert",
  image: "Image",
  divider: "Divider",
  // under each in the Insert and slash menus
  paragraphDescription: "Plain text.",
  headingDescription: (level: number) =>
    ["A title for the whole text.", "A section's title.", "A title within a section."][level - 1],
  codeBlockDescription: "Code, shown as it's typed.",
  comarkDescription: "Raw markdown.",
  bulletedListDescription: "Items in no particular order.",
  numberedListDescription: "Steps, in order.",
  taskListDescription: "Things to do, ticked off as they're done.",
  tableDescription: "Rows and columns, under a row of headings.",
  quoteDescription: "Words from somewhere else.",
  imageDescription: "A picture, uploaded or by its address.",
  dividerDescription: "A line between sections.",
  edit: (name: string) => `Edit ${midSentence(name)}`,
  address: "Address",
  addressHint: "Leave it empty to remove the link.",
  addressInvalid: "Use a web or email address, or a path.",
  imageFile: "File",
  imageFileHint: "Or give the address of one that's online.",
  uploadFailed: "Couldn't upload the image. Try again.",
  altText: "Description",
  altTextHint: "What the image shows, for people who can't see it.",
  save: "Save",
  cancel: "Cancel",
  // a KbdGroup that runs its keys, as aria-keyshortcuts names them
  press: (keys: string) => `Press ${keys}`,
  // Kbd's symbols, for screen readers
  command: "Command",
  shift: "Shift",
  option: "Option",
  control: "Control",
};

// what Locale's value is made of: each word as a string, or a function of what it's about, and lang
type Words = typeof english;

const Context = createContext<Words>(english);

// the words float uses where it's drawn
const useLocale = () => useContext(Context);

// sets the words float uses inside it, e.g. an app's own language: any left out are the ones
// around it, or English
function Locale(
  props: ParentProps<{
    /** The words to use, each a string or a function of what it's about; any left out are kept. */
    value: Partial<Words>;
  }>,
) {
  const around = useLocale(),
    // getters, so a word changed later is read where it's shown
    words = {} as Words;
  for (const key of Object.keys(english) as (keyof Words)[])
    Object.defineProperty(words, key, { get: () => props.value[key] ?? around[key] });
  return <Context value={words}>{props.children}</Context>;
}

export { english, Locale, midSentence, useLocale, type Words };
