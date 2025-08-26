# Data Scraper Chrome Extension (React + Vite)

A lightweight Chrome extension to extract text content from the current page using CSS selectors. Enter a selector (e.g., `p`, `h1`, `.class`, `#id`), preview the results, and export them as CSV.

## Features

- CSS selector-based extraction from the active tab
- Result count badge and scrollable list
- Export to CSV with proper escaping
- Helpful empty state and inline errors
- Small “Get Advice” demo action to verify network access

## Tech Stack

- React 18 + Vite
- Chrome Extension APIs: `tabs`, `scripting`

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Development (web preview)

You can preview the UI in a regular browser tab. Actions that rely on Chrome extension APIs are disabled in this mode.

```bash
npm run dev
```

Open the printed URL. The Extract button will show a banner indicating extension-only actions.

### 3) Production build

```bash
npm run build
```

This outputs a packaged extension to the `dist/` folder.

### 4) Load the extension in Chrome

1. Open `chrome://extensions`
2. Enable “Developer mode” (top-right)
3. Click “Load unpacked”
4. Select the `dist/` directory
5. Pin the extension and open the popup on any page

## How to Use

1. Navigate to a page with content you want to extract
2. Open the extension popup
3. Enter a CSS selector, for example:
   - `p` (all paragraphs)
   - `h1`
   - `.product-title`
   - `#main`
4. Click “Extract”
5. Review the results in the list and the count badge
6. Click “Export CSV” to download the results

Tip: If nothing appears, try a broader selector first (e.g., `p`) and refine from there.

## File Structure (key parts)

- `src/App.jsx` — Popup UI and logic
- `src/App.css` — Popup styles
- `src/index.css` — Global resets (tuned for extension popup)
- `public/manifest.json` — Base extension manifest used by Vite during build
- `dist/` — Build output to load as unpacked extension

## Permissions

The extension uses:

- `tabs` — to target the active tab
- `scripting` — to inject a small content script function that queries the DOM

If you change host permissions or need access to specific sites, update `public/manifest.json` accordingly and rebuild.

## Troubleshooting

- “chrome is not defined” in dev preview: expected. The UI runs outside the extension context; actions are disabled until loaded as an extension.
- No results: ensure your selector matches existing elements on the page. Try a simple tag like `p`.
- Export button disabled: it enables only when there are results.
- Visual black padding outside popup: we set transparent backgrounds in `src/index.css` so the popup frame should look clean. If you still see dark areas, check your browser theme.

## Scripts

```bash
npm run dev      # Start Vite dev server (UI preview only)
npm run build    # Build the extension into dist/
```
