# Quotes App — React + TypeScript + Vite

Small quote manager built with React, TypeScript and Vite. Allows adding, storing (localStorage) and browsing quotes.

## Prerequisites

- Node.js 18+ (Windows)
- npm (or yarn/pnpm)

## Quick setup (Windows)

1. Install dependencies
   - npm:
     ```
     npm install
     ```
2. Start dev server

   ```
   npm run dev
   ```

   Open the URL printed by Vite (usually http://localhost:5173).

3. Build for production
   ```
   npm run build
   ```
   Preview the production build:
   ```
   npm run preview
   ```

(If your project uses a different package manager, replace npm with yarn or pnpm.)

## Useful scripts

(These are the common scripts — check your package.json for exact names.)

- npm run dev — start dev server (HMR)
- npm run build — build production bundle
- npm run preview — locally preview the production build
- npm run lint — run linters (if configured)
- npm run test — run unit tests (if configured)
- npm run format — format code (if configured)

## Project structure (important files)

- src/App.tsx — app root, initial quotes and top-level state
- src/components/Header.tsx — header component (prop: count: number)
- src/components/Form.tsx — form to add quotes (props: onAddQuote, onReset)
- src/components/Quotes.tsx — quotes carousel/list (props: quotes, onReset)
- src/img — static images (background referenced in App.tsx)

## Type info & props (quick reference)

- Quote type: { author: string; text: string }
- onAddQuote: (quote: Quote) => void — callback to add a quote
- onReset: () => void — callback to reset to default quotes

## LocalStorage & troubleshooting

- Quotes persist in browser localStorage under the key `quotes`. To reset manually:
  1. Open DevTools → Application → Local Storage → select the site.
  2. Delete the `quotes` key.
- Or call the provided reset button in the UI (if wired up).

## Styling

- Tailwind CSS utilities used in components (classes like w-4/5, mx-auto, etc.). Adjust classes in components to change layout.

## Recommended TypeScript checks

If you add or change types, restart the TS server in your editor. Install types if missing:

```
npm install --save-dev typescript @types/react @types/react-dom
```

## Notes / tips

- Prefer controlled inputs in Form.tsx (use useState for each input) to avoid browser autofill/retained values.
- When updating state arrays, use the functional updater: setQuotes(prev => [...prev, newQuote]) to avoid stale state.
- To append at the end: setQuotes(prev => [...prev, newQuote]); to prepend: setQuotes(prev => [newQuote, ...prev]).

## Contributing

Fork, branch, and open a PR. Keep changes focused and add tests where relevant.

## License

Specify a license for your project (e.g. MIT) or remove this section.
