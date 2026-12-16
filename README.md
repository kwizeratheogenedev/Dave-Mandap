# Dave Mandap Salon & Spa — demo website

Pitch demo built with **Astro 7 + Tailwind CSS 4**. Static output, almost no JavaScript,
and fast on mobile data. Bookings go to WhatsApp, so there is no server to run.

## Run
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # static site in dist/ (deploy to Netlify, Vercel or Cloudflare Pages)

## Edit content (no design changes needed)
Everything is in `src/data/site.ts`:
- `DEMO.preparedBy` / `DEMO.contact`: your name in the demo ribbon and footer. Set `DEMO.enabled = false` when it goes live.
- `menu` / `ritual`: services and **sample** prices (replace with the salon's real menu).
- `hours`, `business`: address, phone, WhatsApp, socials.
- `gallery`, `heroPhoto`, `aboutPhoto`: put photos in `public/photos/` and set `src: '/photos/name.jpg'`.
- `locations`: second branch (Car-Free Zone) is marked "Coming soon". Confirm with the owner.

Before going live, remove `<meta name="robots" content="noindex">` in `src/layouts/Layout.astro`.

## Photos
The demo uses free-licence sample photos from Unsplash (hotlinked; no attribution required).
Credits: Nate Johnston, Gabriela, André Reis, Lera Kogan, QUENTIN Mahe, Mustafa Sheikhmouss,
Lindsay Cash, Giorgio Trovato, Mr Shave. Replace them with the salon's own photos before going live.

## Photos
The demo uses free-licence sample photos from Unsplash (hotlinked; no attribution required).
Credits: Nate Johnston, Gabriela, André Reis, Lera Kogan, QUENTIN Mahe, Mustafa Sheikhmouss,
Lindsay Cash, Giorgio Trovato, Mr Shave. Replace them with the salon's own photos before going live.

## Deploy on Netlify
Import this repo in Netlify. `netlify.toml` already sets the build command (`npm run build`),
publish folder (`dist`) and Node 24, so no settings are needed.
