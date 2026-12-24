# Kaiheng Li · Zephyr

[中文简历](https://fufufuwu.github.io/zh/) · [English portfolio](https://fufufuwu.github.io/en/)

I build AI tools for teachers and full-stack web applications. This portfolio brings together my projects, work experience, education and research.

Built with Vue 3, TypeScript, Vue I18n and Vite. Both languages are rendered at build time and served by GitHub Pages.

## Local development

Use Node.js 22.16 or later in the 22.x series.

```sh
cd site
npm ci
npm run dev
```

Edit bilingual text in `src/content.ts`. Run `npm run build` to generate the site, then `npm run preview` to inspect it. Run `npm run check` with Chrome installed to test both languages.

When the résumé or branding changes, rebuild, run `npm run pdf` and `npm run share`, then build again to include the updated downloads and social previews. The Pages workflow publishes only `site/dist` from the main branch.
