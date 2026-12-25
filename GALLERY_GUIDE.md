# CGMC Events & Photo Gallery

The Events page is a static GitHub Pages feature. It reads event details from `data/events.json` and loads photographs directly from the repository. The photographs migrated from the retired Campus Life pages remain in `assets/images/`; the JSON points directly to those existing files, so they are not duplicated. New event photographs can be placed in the matching `photos/` category folders.

## Add photographs

1. Open the repository on GitHub.
2. Open the matching folder under `photos/` (academic, cultural, sports, college-functions or health-awareness).
3. Create an event folder using a short lowercase slug, for example `photos/academic/pleuralis-ug-workshop-2026/`.
4. Upload the event photographs into that folder. Prefer compressed WebP or JPEG images; resize very large originals before uploading.
5. Edit `data/events.json` and add the image paths to the event's `photos` array. Set `coverImage` to the preferred thumbnail.

## Add an event

Add a new object inside the `events` array in `data/events.json`:

```json
{
  "id": "pleuralis-ug-workshop-2026",
  "title": "Pleuralis UG Workshop 2026",
  "category": "academic",
  "date": "2026-12-10",
  "department": "Department of Respiratory Medicine",
  "venue": "Government Medical College and Hospital",
  "description": "A short description of the event.",
  "coverImage": "photos/academic/pleuralis-ug-workshop-2026/cover.webp",
  "photos": [
    {
      "src": "photos/academic/pleuralis-ug-workshop-2026/photo-01.webp",
      "alt": "Participants during the workshop",
      "caption": "Workshop session"
    },
    {
      "src": "photos/academic/pleuralis-ug-workshop-2026/photo-02.webp",
      "alt": "Faculty and participants",
      "caption": "Faculty and participants"
    }
  ],
  "keywords": ["workshop", "undergraduate", "respiratory medicine"]
}
```

## Available category IDs

- `academic` — Academic Activities
- `cultural` — Cultural Activities
- `sports` — Sports Activities
- `college-functions` — College Functions
- `health-awareness` — Health Awareness & Outreach

## Important notes

- Keep every event `id` unique.
- Use ISO dates in `YYYY-MM-DD` format.
- Use repository-relative image paths beginning with `photos/`.
- The first image can be used as the event card cover when `coverImage` is blank.
- An event may have an empty `photos` array while photographs are being collected. It can still include an external highlight link.
- The page is static. Uploading photographs and editing the JSON file are GitHub repository changes; there is no public upload form on the website.
- Obtain appropriate permission before publishing identifiable photographs, especially patient photographs.