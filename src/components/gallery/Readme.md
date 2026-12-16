# Event gallery — how to add photos

The website gallery builds itself from this folder. **No code changes needed.**
Visitors of the website have no upload option anywhere — photos can only be
added here, by a developer, through the project files.

## Add photos to an existing event

1. Copy your images into the event's folder, e.g.
   `src/gallery/2025-10-imc-india-mobile-congress/`
2. Commit + deploy (or just save, if `npm run dev` is running — it appears instantly).

That's it. 1 photo or 200 photos — the gallery adapts.

## Add a brand-new event

1. Create a new folder inside `src/gallery/` named **`YYYY-MM-event-name`**
   (use dashes, no spaces), e.g. `2026-03-electronica-india`
2. Put the photos inside it.
3. *(Optional)* copy `event.json` from another event folder and edit it to set
   the proper title, date, location and description. Without it, the title is
   built from the folder name ("Electronica India") and the date from the prefix.

Newest events appear first. Events show up as tabs automatically once there
is more than one.

## Photo names & captions

* Photos are shown in filename order — prefix with numbers to control it:
  `01-company-booth.jpg`, `02-team-with-visitors.jpg`
* The text after the number becomes the caption: `01-company-booth.jpg` → **"Company booth"**
* Camera/phone names such as `IMG_4521.jpg` are fine — they just show no caption.
* Supported: jpg, jpeg, png, webp, avif, gif

## Tips

* Resize big phone/camera photos to about **1800 px wide** (or compress at
  tinypng.com / squoosh.app) — aim for under ~800 KB each so the page stays fast.
* Photos placed directly in `src/gallery/` (not inside a folder) are grouped
  under an event called "Highlights".
* If this folder has no photos at all, the Gallery section hides itself.

## event.json (optional)

```json
{
  "title": "IMC 2025 — India Mobile Congress",
  "date": "October 2025",
  "location": "New Delhi",
  "description": "Short line about the event."
}
```
All four fields are optional.