# Jawhar Foundation

Promoting the natural fragrances, botanical resources, culture and heritage of the Levant.

The site uses Next.js App Router, TypeScript and Tailwind CSS. The homepage lives in
`src/app/page.tsx`, with site metadata in `src/app/layout.tsx`.

## Local development

Use Node.js 24 LTS and npm. If you use nvm, run `nvm use` from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Changes to the homepage
appear automatically. No environment variables or external services are required.

## Production checks

Stop the development server, then run these commands from the repository root.

```sh
npm run lint
npm run build
npm start
```

Check the homepage on port 3000. Use Ctrl+C to stop the server.

## Deploy to Vercel

1. Push the project to GitHub and import the repository in Vercel.
2. Select the repository root and the Next.js framework preset. Use Node.js 24.x
   and keep the default install, build and output settings.
3. Set `main` as the production branch and deploy. Review future changes using
   Vercel preview deployments before merging them into `main`.
