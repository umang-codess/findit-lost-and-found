# FindIt — Lost & Found

A simple Lost & Found platform built with React and Tailwind CSS.

FindIt lets people report items they have lost or found, browse every report in one list, and
see **possible matches** between lost and found items. Everything runs in the browser and is
saved in `localStorage`, so there is no backend to set up.

![FindIt dashboard](screenshots/desktop-dashboard.png)

## Features

- **Dashboard** with total reports, items still lost, found items not yet claimed, and resolved items
- **Report a lost item** or **report a found item** with name, description, category, location and date
- **Form validation** with clear, field-level error messages (including "date can't be in the future")
- **Search by name** (case-insensitive)
- **Filter by category** and **by status** (Lost, Found, Resolved) — search and filters work together
- **Item details** panel with all information
- **Mark as resolved** and **delete** (with confirmation)
- **Possible matches** — a lost report is compared with open found reports (and vice versa) using
  similar names, matching category and shared keywords. Results are clearly labelled as suggestions.
- **Recent reports first**
- **Empty states** for "no reports yet", "no results for these filters" and "no matches yet"
- **Saved in localStorage** — data survives a page refresh; broken or missing data is handled safely
- **Dark mode** with a sun/moon toggle; the selected theme is saved in the browser
- **Responsive** layout for mobile and desktop, keyboard friendly (`Esc` closes panels)

## Tech stack

| Tool | Why |
| --- | --- |
| React 19 (JavaScript / JSX) | UI components and state |
| Vite 7 | Dev server and production build |
| Tailwind CSS 4 | Styling with a small custom theme |
| HTML5 | `index.html` entry, semantic elements, native form inputs |
| Browser localStorage | Saving reports and theme preference without a backend |

No TypeScript, no backend, no database, no UI library, no external APIs.

## Folder structure

```
FindIt/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Logo, report buttons and dark mode toggle
│   │   ├── StatsBar.jsx        # Dashboard numbers (calculated from reports)
│   │   ├── Filters.jsx         # Search box, category select, status buttons
│   │   ├── ReportList.jsx      # List of reports + empty states
│   │   ├── StatusTag.jsx       # Lost / Found / Resolved label
│   │   ├── Modal.jsx           # Side panel used by the form and the details view
│   │   ├── ReportForm.jsx      # Controlled form with validation
│   │   └── ReportDetails.jsx   # Full details, resolve, delete, possible matches
│   ├── utils/
│   │   ├── date.js             # getToday, formatDate, formatDateTime
│   │   └── matching.js         # Potential match scoring
│   ├── constants.js            # Categories, status filters, storage key
│   ├── App.jsx                 # Main state + all add / resolve / delete logic
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind import, theme colours, shared classes
├── screenshots/
├── docs/
│   ├── 01-project-working.md
│   ├── 02-react-concepts.md
│   ├── 03-interview-questions.md
│   └── 04-tricky-questions.md
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Installation

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/<your-username>/findit-lost-and-found.git
cd findit-lost-and-found
npm install
```

## Run locally

```bash
npm run dev       # start the dev server at http://localhost:5173
npm run build     # create a production build in dist/
npm run preview   # serve the production build locally
```

## Screenshots

| Dashboard | Possible matches | Report form |
| --- | --- | --- |
| ![Dashboard](screenshots/desktop-dashboard.png) | ![Details](screenshots/desktop-details.png) | ![Form](screenshots/desktop-form.png) |

| Mobile list | Mobile details |
| --- | --- |
| <img src="screenshots/mobile-dashboard.png" width="260" alt="Mobile list" /> | <img src="screenshots/mobile-details.png" width="260" alt="Mobile details" /> |

## How matching works (short version)

Each report's name, description and location are turned into keywords (lowercase, punctuation
removed, short and common words ignored, simple plurals like "keys" → "key"). A lost report is
then compared with every **open found** report:

| Rule | Points |
| --- | --- |
| At least one common word in the item names | +3 |
| Same category | +2 |
| Each other shared keyword (description / location) | +1 |

Reports with 3 or more points are shown (top 5), highest first. These are suggestions only.

## Limitations

- Data lives in one browser only. Another device or a cleared browser will not see the reports.
- There are no user accounts, so anyone using the browser can resolve or delete a report.
- No contact details or photos are stored.
- Matching is keyword-based. It does not understand synonyms ("phone" vs "mobile") or spelling
  mistakes, and it only reads English letters and numbers.
- No image upload and no notifications when a new match appears.

## Future improvements

- Backend and database so reports are shared between users
- Sign in, so only the person who reported an item can resolve or delete it
- Photo upload and a contact / claim flow
- Better matching with synonyms and typo tolerance
- Email or push notification when a possible match is reported
- Edit an existing report

## License

MIT — free to use for learning.
