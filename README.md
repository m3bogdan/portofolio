# Portfolio

Personal portfolio of Bogdan Mihaila, built with [Astro](https://astro.build) and deployed on Vercel.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Add a project

1. Copy `src/content/projects/_template.md` and rename it, e.g. `my-project.md`.
   The file name becomes the URL: `/projects/my-project/`.
2. Fill in the fields at the top (title, summary, date, type, tags, links).
3. Write about the project below the second `---`. If you leave it empty, the
   project only shows up in the list and links straight to its GitHub/demo.
4. Put PDFs or reports in `public/files/` and link them as `/files/name.pdf`.
5. `npm run dev` to check it, then commit and push. Vercel redeploys automatically.

Set `draft: true` to hide a project while you're still writing it.
If the build fails, the error names the file and field that's wrong
(for example, a missing `summary` or a `type` that isn't `school` or `personal`).

## Edit your info

Name, bio, email, social links and experience/education are in `src/data/site.ts`.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content/projects/` | One Markdown file per project |
| `src/content.config.ts` | The fields a project can have |
| `src/data/site.ts` | Personal info and experience |
| `src/pages/index.astro` | Home page |
| `src/pages/projects/[slug].astro` | Project detail page |
| `src/styles/global.css` | All styles (colors at the top) |
