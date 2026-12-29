# Cantus Dei website

Mobile-first landing page built with Next.js, Tailwind CSS, Motion and dnd-kit. Its look follows the approved business card (`../business-card`).

```bash
pnpm dev     # http://localhost:3000
pnpm lint
pnpm build
```

## Where to change things

- `src/config/site.ts`: WhatsApp number and message, and social profiles. Set a profile's `url` to turn its footer icon into a link.
- `src/data/celebrations.ts`: celebrations, in two groups: joyful ones and farewells.
- `src/data/faqs.ts`: frequently asked questions.
- `src/data/request-steps.ts`: steps to request music, on the page and in the guide (`src/components/guide`).
- `src/data/music-outline.ts`: moments of the Mass and their songs (placeholders for now).
- `src/lib/whatsapp.ts`: message that WhatsApp opens with: a greeting, plus the songs, date and place when it is sent from the guide.
- `src/lib/guitar-audio.ts`: notes of the G major arpeggio that the strings play.
- `src/lib/place-search.ts`: place suggestions (Photon, OpenStreetMap data, no API key) and the area they cover.
- `src/lib/google-maps.ts`: Google Maps link and embedded map (no API key).
- `src/assets/`: background photos of the hero and the second section. If you replace one, update `photoCredits` in `src/config/site.ts`.
- `src/app/globals.css`: brand colors and fonts.
