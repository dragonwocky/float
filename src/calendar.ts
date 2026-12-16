// shared by Date and DateRange
const iso = (date: Date) =>
    [date.getFullYear(), date.getMonth() + 1, date.getDate()]
      .map((part, i) => String(part).padStart(i ? 2 : 4, "0"))
      .join("-"),
  parse = (value: string) => new Date(`${value}T00:00:00`),
  label = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }),
  // each month's name, from january, for a Calendar's month picker
  months = Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(undefined, { month: "long" }).format(new Date(2021, i, 1)),
  ),
  fullDate = new Intl.DateTimeFormat(undefined, { dateStyle: "full" }),
  // a week from sunday
  weekday = new Intl.DateTimeFormat(undefined, { weekday: "narrow" }),
  weekdays = Array.from({ length: 7 }, (_, i) => weekday.format(new Date(2021, 7, 1 + i))),
  monthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1),
  // a month's days, with a gap for each day before its first
  monthDays = (month: Date) => {
    const start = monthStart(month),
      before = start.getDay(),
      count = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: before }, () => undefined),
      ...Array.from(
        { length: count },
        (_, i) => new Date(start.getFullYear(), start.getMonth(), i + 1),
      ),
    ];
  },
  togglePopover = (popover?: HTMLElement) => {
    if (!("commandForElement" in HTMLButtonElement.prototype) && popover) {
      if (popover.matches(":popover-open")) popover.hidePopover();
      else popover.showPopover();
    }
  },
  today = iso(new Date());

export {
  fullDate,
  iso,
  label,
  monthDays,
  months,
  monthStart,
  parse,
  today,
  togglePopover,
  weekdays,
};
