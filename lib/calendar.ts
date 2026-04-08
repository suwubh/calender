export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export type RangeNote = {
  monthKey: string;
  start: string;
  end: string;
  text: string;
};

export type MonthMemo = {
  monthKey: string;
  text: string;
};

export type HolidayMarker = {
  day: number;
  label: string;
};

export type MonthTheme = {
  month: string;
  tagline: string;
  accent: string;
  accentSoft: string;
  accentMuted: string;
  skyTop: string;
  skyBottom: string;
  ridgeDark: string;
  ridgeLight: string;
  paperTint: string;
  badgeText: string;
  holidays: HolidayMarker[];
};

export type CalendarDay = {
  date: Date;
  iso: string;
  dayNumber: number;
  inCurrentMonth: boolean;
  isWeekend: boolean;
  holidayLabel?: string;
};

export const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const MONTH_THEMES: MonthTheme[] = [
  {
    month: "January",
    tagline: "Ice ridges and clean starts",
    accent: "#1691d5",
    accentSoft: "#d9eef8",
    accentMuted: "#8ccdec",
    skyTop: "#dfe8f5",
    skyBottom: "#f6f9fc",
    ridgeDark: "#294766",
    ridgeLight: "#88a7c8",
    paperTint: "#fefcfa",
    badgeText: "#ffffff",
    holidays: [
      { day: 1, label: "New Year" },
      { day: 26, label: "Republic Day" },
    ],
  },
  {
    month: "February",
    tagline: "Soft skies and warm notes",
    accent: "#db5f70",
    accentSoft: "#fce4e7",
    accentMuted: "#f1a9b2",
    skyTop: "#f7d6dc",
    skyBottom: "#fef6f7",
    ridgeDark: "#71404c",
    ridgeLight: "#cb8f9d",
    paperTint: "#fffaf8",
    badgeText: "#ffffff",
    holidays: [{ day: 14, label: "Valentine" }],
  },
  {
    month: "March",
    tagline: "Fresh climbs into spring",
    accent: "#28966f",
    accentSoft: "#dbf2e7",
    accentMuted: "#7ec9aa",
    skyTop: "#d7eee2",
    skyBottom: "#f7fcf9",
    ridgeDark: "#2b5f50",
    ridgeLight: "#8cc4ac",
    paperTint: "#fbfdf9",
    badgeText: "#ffffff",
    holidays: [{ day: 8, label: "Women's Day" }],
  },
  {
    month: "April",
    tagline: "Bright air and clean lines",
    accent: "#f08f34",
    accentSoft: "#fdebd9",
    accentMuted: "#f4b26a",
    skyTop: "#fde2cc",
    skyBottom: "#fff8f2",
    ridgeDark: "#7d5638",
    ridgeLight: "#d7a27c",
    paperTint: "#fffaf4",
    badgeText: "#ffffff",
    holidays: [{ day: 22, label: "Earth Day" }],
  },
  {
    month: "May",
    tagline: "Sunlit trails and longer days",
    accent: "#c94f7c",
    accentSoft: "#f8dfeb",
    accentMuted: "#e39bb7",
    skyTop: "#f6d9e6",
    skyBottom: "#fff8fb",
    ridgeDark: "#734560",
    ridgeLight: "#c591aa",
    paperTint: "#fff9fc",
    badgeText: "#ffffff",
    holidays: [{ day: 12, label: "Nurse Day" }],
  },
  {
    month: "June",
    tagline: "Monsoon edges and cool contrast",
    accent: "#0d8b84",
    accentSoft: "#d6f1ef",
    accentMuted: "#77c4be",
    skyTop: "#d5edef",
    skyBottom: "#f2fbfb",
    ridgeDark: "#235857",
    ridgeLight: "#88b9b6",
    paperTint: "#f9fdfd",
    badgeText: "#ffffff",
    holidays: [{ day: 21, label: "Yoga Day" }],
  },
  {
    month: "July",
    tagline: "Deep water, darker shadows",
    accent: "#2668d8",
    accentSoft: "#dbe7fd",
    accentMuted: "#7ea3ef",
    skyTop: "#d8e4fb",
    skyBottom: "#f6f9fe",
    ridgeDark: "#243f6d",
    ridgeLight: "#7a99cc",
    paperTint: "#fbfcff",
    badgeText: "#ffffff",
    holidays: [{ day: 1, label: "Midyear" }],
  },
  {
    month: "August",
    tagline: "High color and bold weekends",
    accent: "#ef6a3c",
    accentSoft: "#fde5de",
    accentMuted: "#f5aa8f",
    skyTop: "#fde1d5",
    skyBottom: "#fff7f4",
    ridgeDark: "#7c4c3d",
    ridgeLight: "#d19a87",
    paperTint: "#fffaf8",
    badgeText: "#ffffff",
    holidays: [{ day: 15, label: "Independence Day" }],
  },
  {
    month: "September",
    tagline: "Sharper air, steadier rhythm",
    accent: "#7b57c8",
    accentSoft: "#ece5fb",
    accentMuted: "#b3a0e3",
    skyTop: "#e8e1f7",
    skyBottom: "#fbf9ff",
    ridgeDark: "#54437d",
    ridgeLight: "#a696cf",
    paperTint: "#fcfbff",
    badgeText: "#ffffff",
    holidays: [{ day: 5, label: "Teachers' Day" }],
  },
  {
    month: "October",
    tagline: "Golden light and crisp pages",
    accent: "#c97321",
    accentSoft: "#f8e7d4",
    accentMuted: "#e3b077",
    skyTop: "#f7e2c8",
    skyBottom: "#fff9f1",
    ridgeDark: "#6f4d2f",
    ridgeLight: "#c89b6f",
    paperTint: "#fffbf5",
    badgeText: "#ffffff",
    holidays: [{ day: 2, label: "Gandhi Jayanti" }],
  },
  {
    month: "November",
    tagline: "Evening tones and quiet focus",
    accent: "#935ab8",
    accentSoft: "#f0e3f9",
    accentMuted: "#bf9ad6",
    skyTop: "#eadcf4",
    skyBottom: "#fcf8ff",
    ridgeDark: "#5a416d",
    ridgeLight: "#a98cc0",
    paperTint: "#fdf9ff",
    badgeText: "#ffffff",
    holidays: [{ day: 14, label: "Children's Day" }],
  },
  {
    month: "December",
    tagline: "Snowglass light and year-end calm",
    accent: "#0e7cab",
    accentSoft: "#dbf0f8",
    accentMuted: "#7dbdd9",
    skyTop: "#d6edf7",
    skyBottom: "#f4fbfe",
    ridgeDark: "#274f63",
    ridgeLight: "#88adc0",
    paperTint: "#f9fdff",
    badgeText: "#ffffff",
    holidays: [{ day: 25, label: "Christmas" }],
  },
];

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function isSameDay(left: Date | null, right: Date | null) {
  if (!left || !right) {
    return false;
  }

  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function compareAsc(left: Date, right: Date) {
  return left.getTime() - right.getTime();
}

export function clampRange(range: DateRange) {
  if (!range.start || !range.end) {
    return range;
  }

  return compareAsc(range.start, range.end) <= 0
    ? range
    : { start: range.end, end: range.start };
}

export function isWithinRange(date: Date, start: Date | null, end: Date | null) {
  if (!start || !end) {
    return false;
  }

  const [from, to] = compareAsc(start, end) <= 0 ? [start, end] : [end, start];
  return compareAsc(date, from) >= 0 && compareAsc(date, to) <= 0;
}

export function formatMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function toIsoDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

export function fromIsoDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatMonthLabel(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function formatRangeLabel(range: DateRange) {
  if (!range.start) {
    return "No range selected";
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  });

  if (!range.end) {
    return `Start: ${formatter.format(range.start)}`;
  }

  const normalized = clampRange(range);
  const start = normalized.start;
  const end = normalized.end;

  if (!start || !end) {
    return "No range selected";
  }

  return `${formatter.format(start)} - ${formatter.format(end)}`;
}

export function buildCalendarDays(monthDate: Date) {
  const monthStart = startOfMonth(monthDate);
  const firstWeekday = (monthStart.getDay() + 6) % 7;
  const gridStart = addDays(monthStart, -firstWeekday);

  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);
    const monthTheme = MONTH_THEMES[date.getMonth()];
    const holiday = monthTheme.holidays.find((item) => item.day === date.getDate());

    return {
      date,
      iso: toIsoDate(date),
      dayNumber: date.getDate(),
      inCurrentMonth: date.getMonth() === monthDate.getMonth(),
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
      holidayLabel: holiday?.label,
    } satisfies CalendarDay;
  });
}
