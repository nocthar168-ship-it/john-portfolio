# John — Portfolio

**Live:** <https://john-portfolio-three-mocha.vercel.app>

A bilingual **English / ខ្មែរ** developer portfolio built with **React 19**, **Vite**, and **Tailwind CSS 4**. It has a live anime video backdrop, a local MP3 soundtrack player, Khmer typography and gold kbach ornamentation, falling sakura petals, scroll reveals, and tilt cards.

> Replace the placeholder name/email if needed. The contact email is currently `hello@john.dev`. Your TikTok, Facebook, and Telegram links are connected.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually <http://localhost:5173>.

Production build:

```bash
npm run build
npm run preview
```

## Language switch

Use the **EN / ខ្មែរ** control next to the logo. The choice is saved in `localStorage` and the entire page switches language without a reload.

All copy lives in:

```
src/i18n/translations.js
```

Edit the `en` and `km` objects there to change any text. The language provider is in `src/i18n/LanguageContext.jsx` and is wrapped around the app in `src/main.jsx`.

The browser language is used on the first visit (`km` → Khmer, otherwise English).

## Deploy to Vercel

This project is already configured for Vercel via `vercel.json`.

### Option A — with your account

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option B — temporary deployment (no login)

```bash
npx vercel deploy --temporary
```

Vercel prints a deployment URL and a claim link. Open the claim link while logged in to keep the deployment.

Vercel detects Vite, runs `npm run build`, and serves `dist/`.

## Project structure

```
public/media/
  twixxel.mp4           # web-optimised background loop (~2.5 MB)
  twixxel-poster.jpg    # poster frame
  soundtrack.mp3        # local soundtrack (~62 MB, 46:43)
src/
  components/
    Header.jsx          # nav, EN/ខ្មែរ switch, global music toggle
    Hero.jsx            # bilingual hero + typewriter
    About.jsx           # bio, services, stack
    Work.jsx            # website / Telegram bot / top-up / shop cards
    Soundtrack.jsx      # HTML5 MP3 player + Angkor cover
    Contact.jsx         # email, Gmail, TikTok, Facebook, Telegram
    Footer.jsx
    VideoBackground.jsx
    Petals.jsx
    KhmerBand.jsx
    Reveal.jsx
    Icons.jsx
  i18n/
    translations.js     # EN + KM copy
    LanguageContext.jsx
  lib/
    soundtrackStore.js  # shared state for the header music button
  index.css
  App.jsx
  main.jsx
```

## Customise

### Name and email

- `John` appears in the hero, title/meta, header/footer, and translations.
- `hello@john.dev` is used in `src/components/Hero.jsx`, `src/components/Contact.jsx`, and the Gmail compose link.
- I cannot create a Google account for you. Replace the email with your real Gmail address once you have it. The **Gmail** card opens Gmail compose using the address in `Contact.jsx`.

### Social links

- Hero: `src/components/Hero.jsx`
- Contact cards and handles: `src/components/Contact.jsx`
- Footer: `src/components/Footer.jsx`

Current links:

- TikTok: `https://www.tiktok.com/@mylifemyway.2`
- Facebook: `https://web.facebook.com/profile.php?id=61590257678962`
- Telegram: `https://t.me/idcwhouaree`

### Media

- **Background video:** replace `public/media/twixxel.mp4` and `twixxel-poster.jpg` with the same filenames. The CSS inverting/tinting is in `.video-bg__video` in `src/index.css`; adjust it for new footage.
- **Soundtrack:** replace `public/media/soundtrack.mp3`. The player is in `src/components/Soundtrack.jsx`. Change `TRACK` there for the title/artist/source link.

### Colors, fonts, Khmer ornaments

- Design tokens are in the `@theme` block at the top of `src/index.css`.
- Khmer fonts: **Kantumruy Pro** (body/labels) and **Moul** (decorative) from Google Fonts.
- Gold kbach band: `.khmer-band`
- Gold inner card frame: `.khmer-frame`
- Angkor icon: `Angkor` in `src/components/Icons.jsx`

## Audio notes

- The soundtrack is a **46:43 MP3, ~62 MB**, provided by the site owner. It streams with `preload="metadata"`.
- The site attempts to autoplay it on load. Browsers block audible autoplay until a visitor interacts, so it falls back to the header music button and the player controls. The first pointer interaction on the page also starts playback (except on the audio controls themselves).
- Replace the MP3 with an optimized/shortened version before a large public launch if bandwidth matters.
- Only publish audio you have the rights to use.

## Accessibility

- `prefers-reduced-motion` disables the background video autoplay and most animation.
- Both language modes set the correct `lang` attribute.
- Keyboard controls, `aria-live` playback/copy feedback, and visible focus states are included.

## Credits

- Background footage: `twixxel` (provided by the site owner)
- Soundtrack: **PIRONHB** — MIXTAPE III (HB Remix)
- Built with React, Vite, Tailwind CSS, and Khmer gold.
