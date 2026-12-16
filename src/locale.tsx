import { createContext, useContext, type ParentProps } from "solid-js";

// every word float shows or reads out itself, in English; an app sets its own with Locale
const english = {
  // Spinner, Skeleton
  loading: "Loading",
  // Dialog, toasts
  close: "Close",
  // Notice
  dismiss: "Dismiss",
  // a field that isn't required
  optional: "Optional",
  // Toaster's region
  notifications: "Notifications",
  // Title
  breadcrumbs: "Breadcrumbs",
  // Calendar
  month: "Month",
  year: "Year",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  // Date, DateRange
  anyDate: "Any date",
  clearDate: "Clear date",
  clearDates: "Clear dates",
  // Time
  chooseTime: "Choose time",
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
  reveal: (label: string) => `Reveal ${label.toLowerCase()}`,
  hide: (label: string) => `Hide ${label.toLowerCase()}`,
  // Select
  filterOptions: "Filter options",
  typeToFilter: "Type to filter...",
  none: "None",
  selectAll: "Select all",
  clearAll: "Clear all",
  clear: (label: string) => `Clear ${label.toLowerCase()}`,
  // Combobox's tags, FileDrop's files
  remove: (name: string) => `Remove ${name}`,
  // FileDrop
  chooseFiles: (multiple: boolean) => (multiple ? "Choose files" : "Choose a file"),
  dropFiles: (multiple: boolean) => (multiple ? "Drop files here, or" : "Drop a file here, or"),
  browse: "browse",
  // Palette
  searchCommands: "Search commands",
  typeACommand: "Type a command or search...",
  noResults: "No results",
  // Table
  nothingToShow: "Nothing to show.",
  // TableEditor
  selectAllRows: "Select all rows",
  add: "Add",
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
  keepAbove: "Keep the lines above =======",
  keepBelow: "Keep the lines below =======",
  // Shortcut, keys as aria-keyshortcuts names them
  press: (keys: string) => `Press ${keys}`,
  // Kbd's symbols, for screen readers
  command: "Command",
  shift: "Shift",
  option: "Option",
  control: "Control",
};

// what Locale's value is made of: each word as a string, or a function of what it's about
type Words = typeof english;

const Context = createContext<Words>(english);

// the words float uses where it's drawn
const useLocale = () => useContext(Context);

// sets the words float uses inside it, e.g. an app's own language: any left out are the ones
// around it, or English
function Locale(props: ParentProps<{ value: Partial<Words> }>) {
  const around = useLocale(),
    // getters, so a word changed later is read where it's shown
    words = {} as Words;
  for (const key of Object.keys(english) as (keyof Words)[])
    Object.defineProperty(words, key, { get: () => props.value[key] ?? around[key] });
  return <Context value={words}>{props.children}</Context>;
}

export { english, Locale, useLocale, type Words };
