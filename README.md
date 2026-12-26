# jonahkalkman.nl

Portfolio of Jonah Kalkman, freelance creative developer in Rotterdam. The code is in English, the site itself in Dutch.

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
| `app/page.tsx` | Homepage |
| `app/about` | "Over mij" |
| `app/work` | Projects overview, and a page per project in `[slug]` |
| `app/components` | Sections and shared components |
| `app/lib` | Content, settings, hooks and animation helpers |
| `app/globals.css` | Colors, type styles, animations and page transitions |
| `public/images` | Photos, logos and project images |

## Changing content

| What | Where |
| --- | --- |
| Projects | `app/lib/projects.ts` |
| Email address and social links | `app/lib/contact.ts` |
| Menu | `app/lib/navLinks.ts` |
| Hero photo and its crop | `app/lib/heroImage.ts` |
| Client logos | `app/components/ClientLogos.tsx` |
| Work experience | `app/components/ResumeTimeline.tsx` |
| Site address and structured data | `app/lib/site.ts` |
| Default page title and description | `app/layout.tsx` |

Other texts are in the component of their section.

### Adding a project

1. Put the images in `public/images`.
2. Add a link preview of 1200 × 630 pixels as `public/images/share/<slug>.jpg`.
3. Add the project to `app/lib/projects.ts`. The order there is the order on the site, and `highlighted: true` also shows it on the homepage.

The project page, sitemap and structured data follow from that.

## Animations

- **Load screen** (`HeroIntro.tsx`): the hero photo builds up from coarse blocks with WebGL and then flies into place. It plays when the homepage is opened or reloaded, not when navigating to it.
- **Text** (`RevealWords.tsx`, `RevealOnScroll.tsx`): titles slide in word by word and smaller text fades in, once it scrolls into view.
- **Page transitions** (`ProjectImage.tsx`): a project's image moves to its place on the next page, with React's `ViewTransition`. This uses the experimental `viewTransition` option in `next.config.ts`.

Visitors who prefer reduced motion get the site without these animations. Keep that working when adding new ones.

## Deployment

Vercel deploys every push to `main` to [jonahkalkman.nl](https://jonahkalkman.nl). Run `pnpm lint` and `pnpm build` before pushing.
