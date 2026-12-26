# jonahkalkman.nl

Portfolio of Jonah Kalkman, freelance creative developer in Rotterdam. The site is in Dutch and English.

**Live:** [jonahkalkman.nl](https://jonahkalkman.nl)

Built with [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript and Tailwind CSS 4. All animations are plain CSS, React and WebGL, without an animation library.

## Getting started

You need Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The site then runs on [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Makes a production build, including a type check |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Checks the code with ESLint |

## Structure

| Path | What's in it |
| --- | --- |
| `app/[lang]/page.tsx` | Homepage |
| `app/[lang]/about` | "Over mij" |
| `app/[lang]/work` | Projects overview, and a page per project in `[slug]` |
| `app/i18n` | All texts in Dutch and English, and the language settings |
| `app/components/home`, `about`, `work`, `not-found` | Sections of those pages |
| `app/components/layout` | Header, menus, footer and other parts that pages share |
| `app/components/ui` | Buttons, links and other small parts |
| `app/components/motion` | Text reveals and parallax |
| `app/lib` | Project data, settings, hooks and animation helpers |
| `app/globals.css` | Colors, type styles, animations and page transitions |
| `public/images` | Photos, logos and project images |

## Changing content

| What | Where |
| --- | --- |
| All texts, including page titles | `app/i18n/nl.json` and `app/i18n/en.json` |
| Images, stack and website of projects | `app/lib/projects.ts` |
| Email address and social links | `app/lib/contact.ts` |
| Menu | `app/lib/navLinks.ts` |
| Hero photo and its crop | `app/lib/heroImage.ts` |
| Client logos | `app/components/home/ClientLogos.tsx` |
| Company logos and their order | `app/components/about/ResumeTimeline.tsx` |
| Site address and structured data | `app/lib/site.ts` |

### Languages

Dutch has no language in its addresses (`/work`), English starts with `/en` (`/en/work`). `proxy.ts` takes care of that. Both JSON files have the same structure, and the build fails when a text is missing in English. Keep placeholders like `{company}` in place.

### Adding a project

1. Put the images in `public/images`.
2. Add link previews of 1200 × 630 pixels: `public/images/share/<slug>.jpg` in Dutch and `public/images/share/en/<slug>.jpg` in English.
3. Add the texts to `projects` in both language files, with the slug as name.
4. Add the project to `app/lib/projects.ts`. The order there is the order on the site, and `highlighted: true` also shows it on the homepage.

The project page, sitemap and structured data follow from that.

## Animations

- **Load screen** (`HeroIntro.tsx`): the hero photo builds up from coarse blocks with WebGL and then flies into place. It plays when the homepage is opened or reloaded, not when navigating to it.
- **Text** (`RevealWords.tsx`, `RevealOnScroll.tsx`): titles slide in word by word and smaller text fades in, once it scrolls into view.
- **Page transitions** (`PageTransition.tsx`, `ProjectImage.tsx`): the new page wipes up over the old one, and a project's image moves to its place on the next page, with React's `ViewTransition`. This uses the experimental `viewTransition` option in `next.config.ts`.

Visitors who prefer reduced motion get the site without these animations. Keep that working when adding new ones.

## Deployment

Vercel deploys every push to `main` to [jonahkalkman.nl](https://jonahkalkman.nl). Run `pnpm lint` and `pnpm build` before pushing.
