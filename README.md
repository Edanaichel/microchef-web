# MicroChef website

A one-page demo of the MicroChef iPhone app, plus the `/support` and
`/privacy` pages.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Where things live

- `app/page.tsx` and `app/home.css`: the one page, top to bottom.
- `components/`: the how-it-works demo, the Sizzle slider, the illustrated
  ingredients, the hero film player and the parallax fallback.
- `public/demo/`: short clips cut from real app footage, with their stills.
- `public/images/sizzle/` and `public/images/screens/`: mascot art and app
  screens.

## Hero film

Put the landscape (1920 × 1080 or larger) and portrait cuts and their poster
frames in `public/video/`, then point `heroFilm` in `lib/hero.ts` at them. While
it is `null` the hero shows the illustrated kitchen.

## Search indexing

Only a Vercel project whose production domain is `microchef.app` is indexable.
Every other deployment sends `noindex`. See `lib/site.ts`.

## App Store button

There is deliberately none yet. Add it only once the listing is live.
