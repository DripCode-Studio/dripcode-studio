# DripCode Studio

[![Home page of the DripCode Studio website](public/og.jpg)](https://dripcodestudio.com)

The website of DripCode Studio, a design and development studio. It presents our services, our projects and our labs, in French and in English.

**Live site:** [dripcodestudio.com](https://dripcodestudio.com)

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Lucide icons
- Cal.com and Calendly for booking
- Vercel for hosting and analytics

## Run it locally

You need Node.js 20.9 or later and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/DripCode-Studio/dripcode-studio.git
cd dripcode-studio
pnpm install
pnpm dev
```

Then open [localhost:3000](http://localhost:3000). No environment variables are needed.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the site for production |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Checks the code with ESLint |

## Pages

Every page exists under `/fr` and `/en`. A visitor without a language in the address is sent to their saved choice, or to their browser's language.

| Path | Page |
| --- | --- |
| `/` | Home |
| `/services` | Services, with one page for each, and three more for AI |
| `/projects` | Projects, with a case study for each |
| `/labs` | Our own experiments and tools |
| `/studio` | About the studio |
| `/contact` | Contact form and booking |
| `/legal/…` | Legal pages |

## Where things are

```text
src/
  app/[lang]/    Pages, one folder per section
  components/    Header, footer, cards, booking, cookie banner
  content/       All the text, in French and English
  lib/           Site details, languages, metadata, cookie consent
  proxy.ts       Language redirect
public/
  projects/      Project images
```

## Change the content

- **Text of the interface and pages:** `src/content/ui.ts`
- **Services, projects, labs and legal pages:** the file of the same name in `src/content/`
- **Email, social links and booking links:** `src/lib/site.ts`
- **Colours and shared styles:** `src/app/globals.css`

Text is written in both languages, so update the French and the English together.

## Privacy

Analytics, videos and booking calendars load only after the visitor allows them.

## Contact

[dripcodestudio@gmail.com](mailto:dripcodestudio@gmail.com)

## License

[Apache License 2.0](LICENSE)
