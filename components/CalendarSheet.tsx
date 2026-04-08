"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { startTransition, useEffect, useRef, useState } from "react";
import { MonthHeroArt } from "@/components/MonthHeroArt";
import {
  MONTH_THEMES,
  WEEKDAY_LABELS,
  addMonths,
  buildCalendarDays,
  clampRange,
  compareAsc,
  formatMonthKey,
  formatMonthLabel,
  formatRangeLabel,
  fromIsoDate,
  isSameDay,
  isWithinRange,
  startOfMonth,
  toIsoDate,
  type DateRange,
  type MonthMemo,
  type RangeNote,
} from "@/lib/calendar";

const MEMO_STORAGE_KEY = "wall-calendar:month-memos";
const RANGE_NOTE_STORAGE_KEY = "wall-calendar:range-notes";
const LAST_MONTH_STORAGE_KEY = "wall-calendar:last-month";
const SELECTED_RANGE_STORAGE_KEY = "wall-calendar:selected-range";
const SELECTED_RANGES_STORAGE_KEY = "wall-calendar:selected-ranges";

type MonthMemoStore = Record<string, MonthMemo>;
type RangeNoteStore = Record<string, RangeNote>;
type StoredSelection = {
  start: string | null;
  end: string | null;
};
type StoredSelectionStore = Record<string, StoredSelection>;

function readStorage<T>(key: string, fallback: T) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function toDateRange(selection?: StoredSelection | null): DateRange {
  if (!selection?.start) {
    return { start: null, end: null };
  }

  return {
    start: fromIsoDate(selection.start),
    end: selection.end ? fromIsoDate(selection.end) : null,
  };
}

function toStoredSelection(range: DateRange): StoredSelection {
  return {
    start: range.start ? toIsoDate(range.start) : null,
    end: range.end ? toIsoDate(range.end) : null,
  };
}

export function CalendarSheet() {
  const CALENDAR_STAGE_WIDTH_REM = 40.5;
  const CALENDAR_STAGE_HEIGHT_REM = 39.25;
  const CALENDAR_SHELL_TOP_PADDING_REM = 1.75;
  const CALENDAR_SHEET_HEIGHT_REM = 37.5;
  const [displayedMonth, setDisplayedMonth] = useState(() => startOfMonth(new Date()));
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [monthMemos, setMonthMemos] = useState<MonthMemoStore>({});
  const [rangeNotes, setRangeNotes] = useState<RangeNoteStore>({});
  const [selectedRanges, setSelectedRanges] = useState<StoredSelectionStore>({});
  const [hydrated, setHydrated] = useState(false);
  const [animationDirection, setAnimationDirection] = useState<1 | -1>(1);
  const [viewport, setViewport] = useState({ width: 0, height: 0, rootFontSize: 16 });
  const dayRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (cancelled) {
        return;
      }

      const savedMonth = readStorage<string | null>(LAST_MONTH_STORAGE_KEY, null);
      const savedSelections = readStorage<StoredSelectionStore>(
        SELECTED_RANGES_STORAGE_KEY,
        {},
      );
      const savedSelection = readStorage<StoredSelection | null>(
        SELECTED_RANGE_STORAGE_KEY,
        null,
      );
      const resolvedMonth = savedMonth
        ? startOfMonth(fromIsoDate(savedMonth))
        : startOfMonth(new Date());
      const resolvedMonthKey = formatMonthKey(resolvedMonth);
      const monthSelection = savedSelections[resolvedMonthKey] ?? savedSelection;

      if (savedMonth) {
        setDisplayedMonth(resolvedMonth);
      }

      setSelectedRanges(
        monthSelection && !savedSelections[resolvedMonthKey]
          ? {
              ...savedSelections,
              [resolvedMonthKey]: monthSelection,
            }
          : savedSelections,
      );

      setMonthMemos(readStorage<MonthMemoStore>(MEMO_STORAGE_KEY, {}));
      setRangeNotes(readStorage<RangeNoteStore>(RANGE_NOTE_STORAGE_KEY, {}));
      setHydrated(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(
      LAST_MONTH_STORAGE_KEY,
      toIsoDate(startOfMonth(displayedMonth)),
    );
  }, [displayedMonth, hydrated]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(MEMO_STORAGE_KEY, JSON.stringify(monthMemos));
  }, [hydrated, monthMemos]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(RANGE_NOTE_STORAGE_KEY, JSON.stringify(rangeNotes));
  }, [hydrated, rangeNotes]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(
      SELECTED_RANGES_STORAGE_KEY,
      JSON.stringify(selectedRanges),
    );
  }, [hydrated, selectedRanges]);

  const monthKey = formatMonthKey(displayedMonth);
  const selection = toDateRange(selectedRanges[monthKey]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const nextSelection = selectedRanges[monthKey] ?? { start: null, end: null };

    window.localStorage.setItem(
      SELECTED_RANGE_STORAGE_KEY,
      JSON.stringify(nextSelection),
    );
  }, [hydrated, monthKey, selectedRanges]);

  useEffect(() => {
    const syncViewport = () => {
      const rootFontSize =
        Number.parseFloat(
          window.getComputedStyle(document.documentElement).fontSize,
        ) || 16;

      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        rootFontSize,
      });
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);

    return () => {
      window.removeEventListener("resize", syncViewport);
    };
  }, []);

  const theme = MONTH_THEMES[displayedMonth.getMonth()];
  const days = buildCalendarDays(displayedMonth);
  const today = new Date();
  const previewRange =
    selection.start && !selection.end && hoveredDate
      ? clampRange({ start: selection.start, end: hoveredDate })
      : clampRange(selection);
  const activeRange =
    selection.start && selection.end ? clampRange(selection) : { start: null, end: null };
  const activeRangeKey =
    activeRange.start && activeRange.end
      ? `${monthKey}:${toIsoDate(activeRange.start)}:${toIsoDate(activeRange.end)}`
      : null;
  const monthMemo = monthMemos[monthKey]?.text ?? "";
  const activeRangeNote = activeRangeKey ? rangeNotes[activeRangeKey]?.text ?? "" : "";
  const isCompactLayout = viewport.width > 0 && viewport.width <= 820;
  const desktopBaseWidth = CALENDAR_STAGE_WIDTH_REM * viewport.rootFontSize;
  const desktopBaseHeight = CALENDAR_STAGE_HEIGHT_REM * viewport.rootFontSize;
  const desktopScale =
    viewport.width > 0 && viewport.height > 0
      ? Math.min(
          1,
          (viewport.width - 32) / desktopBaseWidth,
          (viewport.height - 24) / desktopBaseHeight,
        )
      : 1;

  const themeStyle = {
    "--accent": theme.accent,
    "--accent-soft": theme.accentSoft,
    "--accent-muted": theme.accentMuted,
    "--paper-tint": theme.paperTint,
    "--badge-text": theme.badgeText,
  } as CSSProperties;

  const stageStyle = {
    ...themeStyle,
    "--calendar-stage-width": `${CALENDAR_STAGE_WIDTH_REM}rem`,
    "--calendar-stage-height": `${CALENDAR_STAGE_HEIGHT_REM}rem`,
    "--calendar-shell-top-padding": `${CALENDAR_SHELL_TOP_PADDING_REM}rem`,
    "--calendar-sheet-height": `${CALENDAR_SHEET_HEIGHT_REM}rem`,
    "--calendar-scale": isCompactLayout ? 1 : desktopScale,
  } as CSSProperties;

  const changeMonth = (delta: 1 | -1) => {
    setAnimationDirection(delta);
    setHoveredDate(null);
    startTransition(() => {
      setDisplayedMonth((current) => addMonths(current, delta));
    });
  };

  const handleDaySelect = (selectedDate: Date) => {
    setHoveredDate(selectedDate);
    setSelectedRanges((current) => {
      const currentSelection = toDateRange(current[monthKey]);
      const nextRange = (() => {
        if (!currentSelection.start || currentSelection.end) {
          return { start: selectedDate, end: null };
        }

        if (compareAsc(selectedDate, currentSelection.start) < 0) {
          return { start: selectedDate, end: currentSelection.start };
        }

        return { start: currentSelection.start, end: selectedDate };
      })();

      return {
        ...current,
        [monthKey]: toStoredSelection(nextRange),
      };
    });
  };

  const clearSelection = () => {
    setHoveredDate(null);
    setSelectedRanges((current) => ({
      ...current,
      [monthKey]: { start: null, end: null },
    }));
  };

  const handleDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moveFocus = (nextIndex: number) => {
      const boundedIndex = Math.min(Math.max(nextIndex, 0), days.length - 1);
      dayRefs.current[boundedIndex]?.focus();
    };

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        moveFocus(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        moveFocus(index - 1);
        break;
      case "ArrowDown":
        event.preventDefault();
        moveFocus(index + 7);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveFocus(index - 7);
        break;
      case "Home":
        event.preventDefault();
        moveFocus(index - (index % 7));
        break;
      case "End":
        event.preventDefault();
        moveFocus(index + (6 - (index % 7)));
        break;
      case "PageUp":
        event.preventDefault();
        changeMonth(-1);
        break;
      case "PageDown":
        event.preventDefault();
        changeMonth(1);
        break;
      default:
        break;
    }
  };

  const updateMonthMemo = (text: string) => {
    setMonthMemos((current) => ({
      ...current,
      [monthKey]: {
        monthKey,
        text,
      },
    }));
  };

  const updateRangeNote = (text: string) => {
    if (!activeRangeKey || !activeRange.start || !activeRange.end) {
      return;
    }

    const rangeStart = activeRange.start;
    const rangeEnd = activeRange.end;

    setRangeNotes((current) => ({
      ...current,
      [activeRangeKey]: {
        monthKey,
        start: toIsoDate(rangeStart),
        end: toIsoDate(rangeEnd),
        text,
      },
    }));
  };

  return (
    <div
      className={`calendar-stage ${isCompactLayout ? "calendar-stage--compact" : ""}`}
      style={stageStyle}
    >
      <div className="calendar-shell mx-auto w-full">
        <div className="calendar-shell__hanger" aria-hidden="true">
          <span className="calendar-shell__hook" />
          <div className="calendar-shell__spiral">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} className="calendar-shell__loop" />
            ))}
          </div>
        </div>

        <article
          key={`${monthKey}-${animationDirection}`}
          className={`calendar-sheet ${animationDirection > 0 ? "calendar-sheet--forward" : "calendar-sheet--backward"}`}
        >
          <div className="calendar-sheet__hero">
            <div className="calendar-sheet__hero-art">
              <MonthHeroArt theme={theme} monthNumber={displayedMonth.getMonth()} />
            </div>
            <div className="calendar-sheet__month-badge">
              <span>{displayedMonth.getFullYear()}</span>
              <strong>{theme.month}</strong>
            </div>
          </div>

          <div className="calendar-sheet__body">
            <section className="calendar-sheet__notes" aria-labelledby="notes-heading">
              <div className="calendar-sheet__notes-header">
                <div>
                  <p className="calendar-sheet__label">Notes</p>
                  <h3 id="notes-heading">Month memo</h3>
                </div>
                <button
                  type="button"
                  className="calendar-sheet__ghost-button"
                  onClick={clearSelection}
                >
                  Clear range
                </button>
              </div>

              <label className="calendar-sheet__sr-only" htmlFor="month-memo">
                Notes for {formatMonthLabel(displayedMonth)}
              </label>
              <textarea
                id="month-memo"
                className="calendar-sheet__textarea calendar-sheet__textarea--lined"
                value={monthMemo}
                onChange={(event) => updateMonthMemo(event.target.value)}
                placeholder="Month notes"
                rows={7}
              />

              <div className="calendar-sheet__range-card">
                <div className="calendar-sheet__range-header">
                  <p className="calendar-sheet__label">Selected range</p>
                  <p className="calendar-sheet__range-pill" aria-live="polite">
                    {formatRangeLabel(selection)}
                  </p>
                </div>
                <label className="calendar-sheet__sr-only" htmlFor="range-note">
                  Note for the selected date range
                </label>
                <textarea
                  id="range-note"
                  className="calendar-sheet__textarea"
                  value={activeRangeNote}
                  onChange={(event) => updateRangeNote(event.target.value)}
                  placeholder="Range notes"
                  rows={4}
                  disabled={!activeRangeKey}
                />
              </div>
            </section>

            <section
              className="calendar-sheet__calendar"
              aria-label={`Calendar for ${formatMonthLabel(displayedMonth)}`}
            >
              <div className="calendar-sheet__calendar-top">
                <div>
                  <p className="calendar-sheet__label">Schedule</p>
                  <h3>{formatMonthLabel(displayedMonth)}</h3>
                </div>
                <div className="calendar-sheet__nav">
                  <button
                    type="button"
                    className="calendar-sheet__nav-button"
                    onClick={() => changeMonth(-1)}
                    aria-label="Show previous month"
                  >
                    {"<"}
                  </button>
                  <button
                    type="button"
                    className="calendar-sheet__nav-button"
                    onClick={() => changeMonth(1)}
                    aria-label="Show next month"
                  >
                    {">"}
                  </button>
                </div>
              </div>

              <div className="calendar-sheet__weekday-row" aria-hidden="true">
                {WEEKDAY_LABELS.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>

              <div className="calendar-sheet__grid" role="grid">
                {days.map((day, index) => {
                  const isStart = isSameDay(day.date, selection.start);
                  const isEnd = isSameDay(day.date, selection.end);
                  const inPreviewRange = isWithinRange(
                    day.date,
                    previewRange.start,
                    previewRange.end,
                  );
                  const isToday = isSameDay(day.date, today);
                  const isSelected = isStart || isEnd;
                  const hoverLabel = [day.holidayLabel, isToday ? "Today" : null]
                    .filter(Boolean)
                    .join(", ");

                  return (
                    <button
                      key={day.iso}
                      ref={(element) => {
                        dayRefs.current[index] = element;
                      }}
                      type="button"
                      role="gridcell"
                      className={[
                        "calendar-sheet__day",
                        day.inCurrentMonth ? "" : "calendar-sheet__day--outside",
                        day.isWeekend ? "calendar-sheet__day--weekend" : "",
                        inPreviewRange ? "calendar-sheet__day--range" : "",
                        isSelected ? "calendar-sheet__day--selected" : "",
                        isToday ? "calendar-sheet__day--today" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => handleDaySelect(day.date)}
                      onPointerEnter={() => {
                        if (selection.start && !selection.end) {
                          setHoveredDate(day.date);
                        }
                      }}
                      onFocus={() => {
                        if (selection.start && !selection.end) {
                          setHoveredDate(day.date);
                        }
                      }}
                      onKeyDown={(event) => handleDayKeyDown(event, index)}
                      title={hoverLabel || undefined}
                      aria-label={`${day.date.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}${day.holidayLabel ? `, ${day.holidayLabel}` : ""}`}
                      aria-current={isToday ? "date" : undefined}
                      aria-selected={isSelected || inPreviewRange}
                    >
                      <span className="calendar-sheet__day-number">{day.dayNumber}</span>
                      <span className="calendar-sheet__day-meta">
                        {day.holidayLabel ? (
                          <span className="calendar-sheet__holiday-dot" aria-hidden="true">
                            {day.holidayLabel.slice(0, 1)}
                          </span>
                        ) : null}
                        {isToday ? <span className="calendar-sheet__today-dot">Today</span> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
