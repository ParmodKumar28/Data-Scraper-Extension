# Data Scraper Extension

A Chrome extension that copies text from any web page. Enter a CSS selector, see the results and save them as a CSV file.

<img src="docs/screenshots/popup.png" alt="Data Scraper popup with results" width="352">

## Features

- Extract text from the open page with a CSS selector, such as `h2`, `.price` or `#title`
- See all results in a numbered list with a total count
- Export the results to a CSV file
- Clear messages when the selector is empty
- Get a random piece of advice, just for fun

## Tech Stack

| Part | Technology |
| --- | --- |
| Popup | React 19, Vite |
| Extension | Chrome Manifest V3, `scripting` and `activeTab` permissions |

## Getting Started

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
git clone https://github.com/ParmodKumar28/Data-Scraper-Extension.git
cd Data-Scraper-Extension
npm install
npm run build
```

Then add it to Chrome:

1. Open `chrome://extensions`
2. Turn on **Developer mode**
3. Click **Load unpacked** and choose the `dist` folder

## How to Use

1. Open any web page and click the extension icon
2. Type a CSS selector, for example `h2` for all sub-headings
3. Click **Extract**, then **Export CSV** to save the results

## Project Structure

```
Data-Scraper-Extension/
├── public/
│   ├── manifest.json   # Extension settings and permissions
│   └── icon.png
└── src/
    ├── App.jsx         # Popup, extraction and CSV export
    └── App.css
```

## Author

**Parmod Kumar** – [@ParmodKumar28](https://github.com/ParmodKumar28)
