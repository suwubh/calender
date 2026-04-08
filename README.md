# Interactive wall calendar

This is my submission for the frontend engineering challenge.

The idea was to build a calendar that still feels like the wall-calendar reference image, but also works like a real interactive component. I tried to keep the visual style close to the brief while adding the required date range selection, notes, responsiveness, and a month flip animation.

## What it does

- lets you select a start date and an end date
- highlights the full range between those dates
- has a month notes section
- has a separate notes section for the selected range
- saves notes and the selected range in local storage
- changes the visual theme by month
- works on desktop and smaller screens

## Tech used

- Next.js
- TypeScript
- Tailwind CSS
- custom CSS for the calendar styling and flip animation

## Running it locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Checks I ran

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## A few implementation notes

- I kept this frontend-only, since the challenge specifically mentioned not spending time on backend work.
- Notes and selected ranges are stored in `localStorage`.
- The calendar itself is loaded client-side with a lightweight placeholder so the initial HTML does not hardcode a stale "current" month or day.
- The calendar starts on Monday because that matched the reference better.
- On desktop the layout stays close to the poster/wall-calendar look. On smaller screens it becomes more scrollable so the UI stays usable instead of getting cramped.

## Main files

- `app/page.tsx` for the page
- `components/CalendarSheet.tsx` for the main calendar logic and UI
- `components/CalendarSheetClient.tsx` for the client-only loading wrapper and initial placeholder
- `components/MonthHeroArt.tsx` for the hero artwork
- `lib/calendar.ts` for date helpers and month data
- `app/globals.css` for the custom styling

## If I had more time

- improve keyboard navigation a little more
- add better holiday data instead of the small sample markers
- fine tune the mobile spacing even more across different screen sizes
