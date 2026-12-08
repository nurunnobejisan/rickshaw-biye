# Rickshaw Biye — Bangladeshi Rickshaw-Art Digital Wedding Invitation

A reusable, open-source, mobile-first (`max-w-[430px]`) digital wedding invitation web application built with **Next.js (App Router, static export ready)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, inspired by vibrant Bangladeshi rickshaw art and scroll-driven storytelling.

## 🔗 Live Website Links

| Link | URL |
|---|---|
| **Live Website (Demo)** | https://rickshaw-biye.vercel.app |
| **Customize & Share Studio** | https://rickshaw-biye.vercel.app/?customize=1 |
| **GitHub Repository** | https://github.com/nurunnobejisan/rickshaw-biye |
| **Vercel Production** | https://rickshaw-biye.vercel.app |

> Open the **Customize & Share** link to edit names, dates, venues, and map links, then copy a shareable invite URL for your own wedding.

## Features

- **Single Source of Truth (`src/config/wedding.config.ts`)**: Edit bilingual (`বাংলা` + `English`) couple names, parents' names, host families, welcome messages, countdown ISO target, and 3 events (Gaye Holud, Biye, Boubhat) in one file.
- **Live Customize Studio (`?customize=1` or Footer Button)**: Any visitor can edit details live, copy a shareable query-parameter URL, or download a pre-filled `wedding.config.ts` file for their own GitHub fork.
- **Bilingual Toggle (`EN | বাংলা`)**: Top-right floating pill switches the entire invitation (including Bengali numerals `০–৯`) between Bengali (default) and English.
- **Hybrid Audio Player**: Bottom-right circular red audio button plays `/music.m4a` (or `/music.mp3`) if placed in `public/`, or seamlessly falls back to a built-in Web Audio API ambient wedding melody.
- **Scroll-Driven Bangladeshi Storytelling**:
  - **Hero Gate**: Hanging geometric rickshaw-art frame, swaying festive bunting (`ফেস্টুন`), misty lakeside hills, and perspective road.
  - **Invitation Billboard**: Ornate rickshaw-art card with Arabic Bismillah calligraphy and a passing green Bangladeshi CNG auto-rickshaw.
  - **Family Signboards**: Bangladesh highway green (`বর`) and maroon (`কনে`) directional road signs on a striped pole.
  - **3 Illustrated Event Cards (`অনুষ্ঠানসূচি`)**: Tea/Holud stall (`গায়ে হলুদ`), Dhaka rickshaw rear hood (`বিয়ে`), and Dhaka coach bus with roof luggage (`বউভাত`) — each with **View Map** and **Add to Calendar** (`.ics` download).
  - **Live Countdown (`দিন গুনছি`)**: 4 color-tabbed flip cards in front of a pastel Dhaka skyline.
  - **Day-to-Night Dhaka Finale**: Scroll transition into starry indigo night featuring the Dhaka Metro Rail viaduct, National Parliament silhouette, crescent moon, blinking fairy lights (`মরিচ বাতি`), parked wedding car, couple meeting, and royal-indigo blessing card.
- **Rich Animations**: Luminous animated sky, glowing sun, drifting clouds, flying birds, falling marigold/rose petals, steam, wheel spins, and scroll-spring vehicle motion.

## Getting Started

```bash
npm install
npm run dev
```

To build a static export (`out/`) for GitHub Pages, Vercel, or Netlify:

```bash
npm run build
```

Optional background music: drop your audio at `public/music.mp3` or `public/music.m4a` (otherwise the built-in Web Audio API melody plays automatically).

## Project Links

- Live Website: https://rickshaw-biye.vercel.app
- Customize Your Own Invite: https://rickshaw-biye.vercel.app/?customize=1
- Source Code: https://github.com/nurunnobejisan/rickshaw-biye
- Issues: https://github.com/nurunnobejisan/rickshaw-biye/issues

---
Made with love for Bangladeshi weddings. **Live:** https://rickshaw-biye.vercel.app
