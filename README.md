# divyaportfolio

Personal portfolio of Metta Divya — Forward Deployed & AI Automation Engineer.

A single static page built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. No database, no login, no server-side secrets.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build
npm run start    # serve the production build
npm run lint
npm run typecheck
```

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults work.
3. Optional: once a custom domain is connected, add the environment variable `SITE_URL` (for example `https://www.yourdomain.com`) and redeploy.

`SITE_URL` controls the canonical link, Open Graph addresses, `sitemap.xml` and `robots.txt`. Without it, Vercel's production domain for the project is used. Locally neither exists, so the canonical link and sitemap entries are left out instead of pointing at a made-up address.

## Where things are

| What | Where |
|---|---|
| Name, title, availability, headline, contact details, booking link | `src/content/profile.ts` |
| The three featured systems, their diagrams, hardening points and links | `src/content/systems.ts` |
| The four capability blocks | `src/content/capabilities.ts` |
| Experience timeline and the "How I work" principles | `src/content/experience.ts` |
| Colours, fonts, buttons, cards | `src/app/globals.css` |
| Accent colour per domain | `src/lib/accent.ts` |
| Page sections | `src/components/sections/` |
| The interactive architecture diagram | `src/components/flow-diagram.tsx` |
| Page title, description, Open Graph | `src/app/layout.tsx` |
| Resume file | `public/resume/Metta_Divya_Resume.pdf` |

To add a system, a role or a skill, add an entry to the matching file in `src/content/`. The page lays it out by itself.

### Links to fill in

- `bookingUrl` in `src/content/profile.ts`: a scheduling link for the "Book 15-Min Call" buttons. While it is empty they open an email with the subject filled in.
- `demoUrl` and `repoUrl` on each system in `src/content/systems.ts`. While they are empty, "Live Demo" is marked "on request" and opens an email, and "GitHub" goes to the GitHub profile.

### Architecture diagrams

Each system has a list of nodes and edges. A node has a column (`col`, its place along the request path) and a row (`row`: 0 for the main path, 1 for supporting stores and feedback loops). The diagram is drawn from that list as SVG, left to right on wide screens and top to bottom on narrow ones. Keep a node's `label` to 16 characters and its `sub` to 17 so they fit the box.

To replace the resume, overwrite `public/resume/Metta_Divya_Resume.pdf` with the new PDF (keep the file name).

## Contact form

The site has no email service, so the form does not send anything itself. It validates the input and opens the visitor's own email app with the message filled in (a `mailto:` link), and says so on the page. To send messages from the site instead, add a route handler that calls an email service, keep its API key in a server-side environment variable, and add rate limiting.

## Design

- Light first: `#F9FAFB` background, white cards with 1px `#E5E7EB` borders, `#090D16` text, `#4B5563` secondary text.
- Obsidian `#090D16` / `#111827` only for architecture diagrams and log readouts.
- Accents: emerald `#10B981` for email infrastructure, indigo `#6366F1` for AI agents, amber `#F59E0B` for SEO and data.
- Plus Jakarta Sans for headings, Inter for text, JetBrains Mono for technical labels. All three are self-hosted from `src/fonts/` (SIL Open Font License).
- Icons are inlined SVG paths in `src/components/icon.tsx`; there are no external images.
