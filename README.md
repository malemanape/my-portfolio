<div align="center">

# El. Steven D. Cruz · Portfolio

**A developer portfolio that plays like the opening of a comic.**
Student full-stack developer at Saint Louis University, on his way to AI engineering.

[**Visit the live site →**](https://elsteven-cruz.vercel.app)

[![check](https://github.com/malemanape/my-portfolio/actions/workflows/check.yml/badge.svg)](https://github.com/malemanape/my-portfolio/actions/workflows/check.yml)
![Astro](https://img.shields.io/badge/Astro-15130F?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-00789A?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-hand--written-15130F?logo=css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deployed-15130F?logo=vercel&logoColor=white)

<img src=".github/readme/grand-opening.gif" alt="The grand opening: El charges across the screen with his greatsword and Merlin floating beside him, Dot trips behind them, his ink spills over the page, and it drains away to reveal the home page." width="860">

</div>

## About

Most portfolios are a list. This one is a story. The home page opens with a short animated intro, then climbs like a mountain: a character card, a Character file of chapters with the projects at the peak, then the way down to the contact section. A small map in the corner tracks how far up the mountain you are.

Every drawing is hand-made SVG, and every animation is CSS or a few lines of TypeScript. There's no UI framework and no CSS framework: just Astro, TypeScript and one stylesheet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.png">
    <img src=".github/readme/hero-light.png" alt="The hero: the name in huge condensed type, a desk with a code editor, and El drawn from behind at his keyboard." width="860">
  </picture>
</p>

## Highlights

**The grand opening.** El charges across with his greatsword, Merlin floating beside him. Dot trips behind them, spills his ink over the whole page, and it drains away to reveal the site. It plays once per visit, any key or scroll skips it, and it never plays for visitors who ask for reduced motion.

**Character card.** Six facts as trading-card tiles that tilt toward the cursor and flip over for more. Explore the whole site and a secret seventh card appears.

<p align="center"><img src=".github/readme/card.png" alt="The Character card: six tiles (Class, First language, Main quest, Side quest, Next arc, Fun fact), one flipped over to its dark back side." width="860"></p>

**The Character file.** One chapter open at a time: Stack (skill bars and logos), Training (the degree as a quest board), Writing (a lore archive with sealed files), Certified (a taped-up trophy wall where each certificate unfolds to full size) and Projects, the peak.

**Projects as episodes.** Each project plays as a muted demo loop, redrawn from the real app or made of its real screens, with play, pause and step controls:
[Merlin](https://github.com/malemanape/Merlin), an AI desktop companion;
[ThriftBite](https://thriftbite.vercel.app/), a surplus-food marketplace;
[Ka-dugo](https://github.com/malemanape/Ka-dugo), a blood-donation PWA;
[Hapag](https://se-hapag.vercel.app/), surplus food from Baguio shops to buyers and partners;
[Ariadne](https://ariadne-dun.vercel.app/), a RAG app that maps a codebase and answers with a thread through it.

<p align="center"><img src=".github/readme/projects.png" alt="The Projects chapter: an episode list on the left, and the Merlin demo playing in a dark code editor with Merlin, a flaming skull, summoned from a magic circle." width="860"></p>

**The certificate wall.** Each certificate is framed and taped up with a mounted label, and links to the issuer's own verification page.

<p align="center"><img src=".github/readme/certs.png" alt="The trophy wall: six framed certificates, the newest (Claude Certified Associate: Foundations) marked NEW." width="700"></p>

**The ending.** dodge.exe, a Game Boy style runner that plays itself until you click it. Then the credits roll, and a post-credits scene waits behind a button.

<p align="center"><img src=".github/readme/footer.png" alt="The footer: dodge.exe on a cyan pixel screen, the credits, and the post-credits comic strip where Merlin blames El for leaving Dot behind." width="860"></p>

**Also inside:**

- a light and dark theme, saved per visitor, that follows the system by default
- sounds synthesized in the browser with the Web Audio API, with no audio files
- live GitHub activity: the contribution calendar redrawn as halftone dots
- Dot, El's ink familiar, who turns up at the desk, on the rock and on the Contact ledge
- keyboard shortcuts (press `?`) and a few secrets: try typing `arete`, or open DevTools

<p align="center">
  <img src=".github/readme/phone-light.png" alt="The home page on a phone, light theme." width="260">
  &nbsp;
  <img src=".github/readme/phone-dark.png" alt="The home page on a phone, dark theme." width="260">
</p>

## Under the hood

- **No framework, no runtime.** Astro renders every page to static HTML at build time. Each feature is a small TypeScript module that enhances the page, and the content reads fine with JavaScript turned off.
- **Data at build time.** The contribution calendar and latest repos are fetched from GitHub during the build, and a nightly GitHub Action triggers a fresh deploy, so the site stays current without any client-side API calls.
- **Accessible by default.** Every animation respects `prefers-reduced-motion`. Everything interactive works from the keyboard, the drawings have text alternatives, and the site is checked with axe on desktop and phone.
- **One design system.** One typeface (Archivo, self-hosted), one accent colour, one spacing scale and one easing curve, all as CSS custom properties. Dark mode swaps the tokens.
- **Strict and checked.** TypeScript in strict mode, and `astro check` plus a full build on every pull request (the badge above).

## Built with

[Astro](https://astro.build) · TypeScript · CSS · [Simple Icons](https://simpleicons.org) · Vercel · GitHub Actions

## Run it locally

Requires Node.js 22.23 or later (Astro 7's minimum).

```bash
git clone https://github.com/malemanape/my-portfolio.git
cd my-portfolio
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve the production build
```

The GitHub activity section works without any setup. Optionally, set `GITHUB_TOKEN` (a token with no scopes) to avoid GitHub's rate limit during builds.

## Project structure

```
src/
├── pages/        the home page, the 404, and /stack.json (read by the GitHub profile)
├── components/   one Astro component per section or drawing
├── scripts/      one TypeScript module per interactive feature
├── data/         the content: profile, certifications, GitHub activity, icons
├── layouts/      the page shell (sets the theme before first paint)
└── styles/       global.css: the design tokens first, then one block per section
public/           fonts, portrait, project art, social card
```

## Credits

Archivo, Fredoka and Figtree are self-hosted under the SIL Open Font License (licence texts in `public/fonts/`). Tool logos come from [Simple Icons](https://simpleicons.org). Everything else, from the drawings to the sounds, is original work by me!
