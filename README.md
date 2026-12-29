# Manidathu Andriyala · Lineage

A React, TypeScript and Vite portfolio. The line drawing runs from tangled inputs through a pointer-responsive lakehouse stack to ordered outputs. Click, tap or press Enter on the stack to cycle through Bronze, Silver and Gold. The About portrait starts in grayscale and follows the pointer in colour. Tap or press Enter to toggle colour. Reduced motion disables tilt. The About section houses the portrait, professional summary and contact links. Each project uses a three-stage diagram that readers can explore by mouse, touch or keyboard. CSS handles the entrance motion and honours reduced motion.

## Publish on GitHub Pages

1. Review the public contact information in the page and PDF before uploading.
2. Create a public repository named portfolio under Manidathu1. Upload the extracted contents to the main branch. Keep docs, src, public and package.json at the repository root.
3. Under Settings → Pages select Deploy from a branch, choose main and /docs and save.
4. Once deployed, visit https://manidathu1.github.io/portfolio/ and check the résumé link.

The docs folder is already built for the first upload. After future changes run npm run build and commit both your source changes and the regenerated docs folder. Replace old build files when syncing. Edit the source files instead of the compiled JavaScript.

## Run in VS Code

Open the extracted folder containing package.json. Use Node.js 22.12+ or 24 LTS and npm. In the integrated terminal run

```sh
npm ci
npm run dev
```

Open the address Vite prints. In Windows PowerShell use npm.cmd if script execution is restricted. For a type check and production test run

```sh
npm run build
npm run preview
```

The included docs folder is a ready-to-serve snapshot. Serve over HTTP at the site root. Rebuild after source edits. npm ci restores the locked dependencies. Fonts and all runtime assets are served locally.

## Edit

- src/data.ts contains the profile, links, jobs, projects, education, credentials and skill groups. Each project has three ordered steps and an optional repository URL. Use a verified URL or omit it.
- src/main.tsx contains navigation, section layout, project controls and markup. Keep the navigation names and section IDs aligned. Update the compact location in src/style.css and certification summary in the status strip when those change.
- src/Flow.tsx draws the SVG. src/style.css holds responsive rules and design tokens. Warm ivory #F6F5ED, petrol #103F3B, vermilion #E65A29, sage #E5EBE2. Space Grotesk variable for display and prose, IBM Plex Mono 400 for labels and dates. Font licenses are in licenses/.
- public/portrait.webp is the optimised 4:5 headshot. public/portrait.jpg is the social image. Replace both together. public/AM-Monogram.svg is the navigation logo. public/AM-Favicon.svg is the browser tab icon. Replace public/Manidathu-Andriyala.pdf with an updated résumé using the same name.
- index.html holds search and Open Graph metadata. The social image assumes https://manidathu1.github.io/portfolio/ as your site address. Update og:image if using another URL. Check that you want all details in the downloadable PDF, including the phone number also shown in About, publicly visible.

## Deploy

Push the extracted project to a repository you control. Import the repository into Vercel using the Vite preset or Netlify using the existing project option. Choose the package.json directory as root, npm run build as build command and docs as output. No environment variables, API keys or server are needed. Alternatively drag the built docs directory into Netlify's manual deploy screen.

## Content checks

The résumé supplies employment, metrics, the consumer goods project, degree and certification. The GitHub profile and supplied project README describe the banking lakehouse. The 2,025 test transactions are separate from daily production throughput. Roadmap work is excluded. LinkedIn is a direct link. No personal credential verification URL was supplied.

Test navigation, the PDF, external destinations and both sets of stage buttons after edits. Check widths 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px. Check Tab, Enter, Escape in the mobile menu, and reduced motion.

## Highlights and navigation

Edit highlights in src/data.ts. The Overview cycles every 3.5 seconds without controls. Reduced motion disables the fades and travelling strokes. The navigation pipeline measures section positions and tab centres in src/usePipeline.ts. Keep the navigation labels and IDs in sync.

## Personalisation

LocalTime.tsx formats the visitor’s device clock. Open Your time to see the time zone. Show my coordinates requests one browser location fix over HTTPS. Coordinates stay in component memory until closed or cleared. No analytics, IP lookup, storage or external map API is used. If location is unavailable or declined the clock keeps running. The clock takes the place of the certification label in the overview. The full credential remains in Expertise.

Flow.tsx contains the two animated SVG paths. useBrush.ts updates CSS coordinates for a colour-only hover effect.
