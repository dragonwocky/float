// shared by Date and DateRange
const iso = (date: Date) =>
    [date.getFullYear(), date.getMonth() + 1, date.getDate()]
      .map((part, i) => String(part).padStart(i ? 2 : 4, "0"))
      .join("-"),
  parse = (value: string) => new Date(`${value}T00:00:00`),
  // a Locale's lang, or the browser's; cached, as building formatters is slow
  formats = new Map<string | undefined, ReturnType<typeof format>>(),
  dates = (lang?: string) => {
    if (!formats.has(lang)) formats.set(lang, format(lang));
    return formats.get(lang)!;
  },
  monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1),
  togglePopover = (popover?: HTMLElement) => {
    if (!("commandForElement" in HTMLButtonElement.prototype) && popover) {
      if (popover.matches(":popover-open")) popover.hidePopover();
      else popover.showPopover();
    }
  },
  // worked out each time, so a page left open past midnight moves on
  today = () => iso(new Date());

function format(lang?: string) {
  const label = new Intl.DateTimeFormat(lang, { dateStyle: "medium" }),
    // each month's name, from january, for a Calendar's month picker
    months = Array.from({ length: 12 }, (_, i) =>
      new Intl.DateTimeFormat(lang, { month: "long" }).format(new Date(2021, i, 1)),
    ),
    fullDate = new Intl.DateTimeFormat(lang, { dateStyle: "full" }),
    monthYear = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }),
    // the day a week starts on, 0 for sunday, as getDay() counts; sunday where the browser can't say
    weekStart = (() => {
      const locale = new Intl.Locale(lang ?? navigator.language) as Intl.Locale & {
        getWeekInfo?: () => { firstDay: number };
        weekInfo?: { firstDay: number };
      };
      return ((locale.getWeekInfo?.() ?? locale.weekInfo)?.firstDay ?? 7) % 7;
    })(),
    weekday = new Intl.DateTimeFormat(lang, { weekday: "narrow" }),
    weekdayName = new Intl.DateTimeFormat(lang, { weekday: "long" }),
    // a week from its first day; 1 august 2021 was a sunday
    weekdays = Array.from({ length: 7 }, (_, i) => new Date(2021, 7, 1 + weekStart + i)).map(
      (date) => ({ short: weekday.format(date), long: weekdayName.format(date) }),
    ),
    // a month's days, with a gap for each day of its first week before its first
    monthDays = (month: Date) => {
      const start = monthStart(month),
        before = (start.getDay() - weekStart + 7) % 7,
        count = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
      return [
        ...Array.from({ length: before }, () => undefined),
        ...Array.from(
          { length: count },
          (_, i) => new Date(start.getFullYear(), start.getMonth(), i + 1),
        ),
      ];
    };
  return { label, months, fullDate, monthYear, weekStart, weekdays, monthDays };
}

export { dates, iso, monthStart, parse, today, togglePopover };
