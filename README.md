# Athira & Deepak — Digital Invitation & RSVP (React)

A mobile-first wedding invitation with a **Lord Krishna & Radha** theme, built with React and Vite (same structure as the RSVP-ANJANA project).

- **Cover:** a moonlit Yamuna night. The names sit in a full moon ringed by turning peacock feathers, with lotuses and lamps floating on the waves. **Open Invitation** widens the moon into a window onto the page, showers petals and feathers, and starts the music.
- **Hero:** a round portrait inside a peacock-feather crown, with the names written around it on an arc. Feathers hang on threads from the top.
- **Invitation:** a gold-rodded scroll that unrolls as you reach it. It holds the card's Malayalam wording with an English rendering, and the bride and groom on two mirrored leaves joined by Radha's lotus.
- **Save the Date:** a bundle of peacock feathers held by a gold bangle. Touching it fans the feathers into a peacock's tail around a round date medallion. A countdown in gold rings and the calendar buttons follow, between Yamuna waves.
- **Ceremonies:** a timeline strung along a golden flute, with ticket-style cards: Thalikettu at Sreekrishna Temple, Guruvayur, then the celebration at M. D. Convention Centre, Konathukunnu (11:00 AM – 2:00 PM).
- **Gallery:** taped, tilted keepsake prints with captions (and a lightbox). **Footer:** hosts and tap-to-call numbers. **RSVP:** built but hidden (see below).

```
index.html                    Vite entry (meta tags, fonts)
public/img/*.jpg              web-sized photos (originals stay in /client_photos)
public/audio/                 put the background track here (see Music)
src/data/wedding.js           ALL invitation text, dates, venues, photos  ← edit here
src/components/               Cover (moon), Hero, Invitation (scroll), DateBand, DateReveal (peacock fan),
                              Ceremonies, Gallery (+ lightbox), RsvpForm, Footer, Ornaments
src/styles.css                palette & fonts at the top in :root, section layout
src/krishna.css               waves, hanging feathers, petals, peacock fan, music button
src/cover.css                 the moon cover
google-apps-script/Code.gs    Google Sheets RSVP collector
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the built dist/
```

## Music

There is no track yet. Put a flute or bhajan track at `public/audio/flute.mp3` (or `flute.m4a`) and it plays when the guest opens the invitation.
Until a file exists, the music button stays hidden.
Set `music.start` in `src/data/wedding.js` to skip a slow intro.

## RSVP

The RSVP form is hidden, like the Anjana invite. To show it, set `SHOW_RSVP = true` in `src/data/wedding.js`.
To collect replies in a Google Sheet:

1. Create a Google Sheet. Open **Extensions → Apps Script**, paste `google-apps-script/Code.gs` and save.
2. **Deploy → New deployment → Web app**, with Execute as **Me** and access **Anyone**. Copy the `/exec` URL.
3. Copy `.env.example` to `.env` and set `VITE_RSVP_ENDPOINT=<that URL>`. On Netlify, Vercel or Cloudflare Pages, set it as an environment variable instead.

## Hosting

Run `npm run build` and deploy `dist/` to any static host. Asset paths are relative, so it also works from a sub-folder.
After hosting, make `og:image` and `og:url` in `index.html` absolute URLs so WhatsApp shows a photo preview.
The link `https://YOUR-DOMAIN/#invite` skips the cover.
