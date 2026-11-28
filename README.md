# Ahmed Bahobeshi — Portfolio

An editorial-style home for my work as a full-stack developer in Stockholm. The site brings together selected projects, a short introduction, my experience, and the tools I work with.

Built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Take a look around

- **Home** — introduction, selected projects, and technology stack
- **About** — a short biography, languages, and skills
- **Experience** — education and work history
- **Projects** — project summaries and individual detail pages

## Run it locally

You’ll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create the static production site locally:

```bash
npm run build
```

The exported site is written to `out/`. GitHub Actions publishes it to GitHub Pages whenever you push to `master`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow detects the project Pages URL and configures the `/portfolio` asset path automatically.

## Make it yours

- Update the home page content and featured projects in `app/page.tsx`.
- Keep project summaries in `app/projects/page.tsx` and detail content in `app/projects/[slug]/page.tsx` in sync.
- Edit the About and Experience pages in `app/about/page.tsx` and `app/experience/page.tsx`.
- Replace images in `public/assets/` and `public/projects/` to use your own work.
- Update contact and social links in `components/footer.tsx`.

Project and portfolio content is stored in the app; no database or environment variables are needed.
