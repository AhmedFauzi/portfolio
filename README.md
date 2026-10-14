# Field Journal portfolio

A small editorial-style developer portfolio built with Next.js App Router, TypeScript and Tailwind CSS. Project, experience and skills content is hardcoded in the app for easy editing. No database, admin panel, or contact service is required.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Edit the project list in `app/page.tsx` and the matching detail content in `app/projects/[slug]/page.tsx`. Replace the example email/social links and add your resume at `public/resume.pdf`.

## Deploy

Import the repository in Vercel and deploy with the default Next.js settings. No environment variables are required.
