# Portfolio

The homepage uses the owner's public Meoo build at https://acr6bu8avcce.meoo.run/ (index-B0DcO_Im.js and index-DAwp75B2.css). This folder contains a port of the browser assets. Original project files and source maps were unavailable.

- Edit zh.json and en.json together. The root defaults to English and remembers the chosen language. Direct /zh/ and /en/ links select their respective languages.
- app.js contains the extracted page components and reveal effects. runtime.js contains the compiled dependencies from the browser bundle. original.css holds the upstream stylesheet.
- controls.jsx and pages.css add the reading theme, PDF link and Intelligent_Edu screenshot gallery. The four images in public/edu-*.jpg were taken from the local demo with no user data.
- Run npm ci, npm run build and npm run check from site/. The browser checks require Chrome. scripts/publish.mjs creates the language entry points. The earlier Vue files and scripts/pages.mjs are retained for reference and are outside the homepage entry graph.
- The external platform scripts are excluded. The Meoo credit is in the footer.
