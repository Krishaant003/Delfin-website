# Delfin Landing Page

A professional, conversion-focused landing page for **Delfin** — an AI-powered study companion that runs entirely on your device. Built with Vite, React, and TypeScript.

## Tech Stack

- [Vite](https://vitejs.dev/) — fast build tool and dev server
- [React 19](https://react.dev/) — component-based UI
- [TypeScript](https://www.typescriptlang.org/) — type-safe JavaScript

## File Structure

```
landing-page/
├── index.html                  # Vite root HTML entry point
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript project references
├── tsconfig.app.json           # TypeScript config for src/
├── tsconfig.node.json          # TypeScript config for vite.config.ts
├── package.json
├── public/
│   └── images/
│       ├── logo.svg            # Delfin logo
│       └── icons/              # 19 SVG icons (flat design, Bright Teal)
└── src/
    ├── main.tsx                # React entry point
    ├── App.tsx                 # Root component — renders all sections
    ├── vite-env.d.ts           # Vite type declarations
    ├── components/             # One file per page section
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── Problem.tsx
    │   ├── MeetDelfin.tsx
    │   ├── Features.tsx
    │   ├── HowItWorks.tsx
    │   ├── PrivacyCallout.tsx
    │   ├── Roadmap.tsx
    │   ├── B2B.tsx
    │   └── Footer.tsx
    ├── hooks/
    │   └── useScrollAnimation.ts  # Intersection Observer hook
    └── styles/
        ├── variables.css       # All CSS design tokens (colors, typography, spacing)
        └── global.css          # Global reset, base styles, shared component styles
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server (hot module replacement enabled):

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

## Build

Compile TypeScript and bundle for production:

```bash
npm run build
```

Output is written to `dist/`. Preview the production build locally:

```bash
npm run preview
```

## Deployment

The `dist/` folder is a fully static site — no server required.

### Netlify

1. Connect your repository to Netlify.
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy.

Or drag-and-drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop).

### Vercel

1. Import the repository in the [Vercel dashboard](https://vercel.com/new).
2. Vercel auto-detects Vite — no extra configuration needed.
3. Deploy.

### GitHub Pages

1. Install the `gh-pages` package: `npm install --save-dev gh-pages`
2. Add a deploy script to `package.json`:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run `npm run deploy`.

> **Note:** For GitHub Pages, set `base` in `vite.config.ts` to your repository name if deploying to a project page (e.g., `base: '/delfin-landing-page/'`).
