# Account Deletion Options in the App Store — dashboard

An interactive, accessible dashboard for this project's supplementary data (`data/Supplement Data.zip`).

How 50 iOS apps (10 App Store categories × 5) implement the account deletion option: discovery, request mechanism, intermediate steps, information given, acknowledgement and dark patterns. Also the IRB documents and condensed interview transcripts.

**Local URL:** http://localhost:8602/ (fixed port, always reused)
**Published URL:** https://shristishrestha.github.io/Apple-AppStore-Account-Deletion-Policy/ (see [DEPLOY.md](DEPLOY.md))

## Sections

| Section | What it shows |
|---|---|
| Overview | headline numbers, dark pattern and mechanism charts, and the supplement's README |
| Discovery | option labels, taps to reach it, first screen, navigation paths |
| Deletion flow | request mechanisms, verification classes, confirm / verify / reason steps, consent UI |
| Information | the 8 information types, deletion kind and stated completion times |
| Acknowledgement | in-app behaviour after the request and email receipts |
| Dark patterns | 6 types, their sub-tactics, counts per app, a category × type heatmap, researcher descriptions |
| App explorer | app list beside the selected app's full coded record (deep link: `#apps/<App name>`) |
| Notes & documents | deletion issues, completion emails, IRB PDFs |

Every chart has a **Table** button (an accessible data table), a hover/focus tooltip and keyboard-focusable marks. The page follows the OS light/dark setting and has a manual toggle. Tables can be sorted, searched and filtered. Pages that hold both charts and a long list split them into sub-tabs, so the list is one click away instead of a long scroll.

## How it works

```
ieee_software-appstore-acc-del/
├── data/Supplement Data.zip      ← source of truth (unchanged)
├── .github/workflows/deploy-pages.yml
└── dashboard/
    ├── build_data.py             ← reads the zip → site/data/*.json + site/files/*
    ├── requirements.txt          ← same as the shared ../../requirements.txt
    └── site/                     ← static site published to GitHub Pages
        ├── index.html, app.js    ← this dashboard
        ├── assets/kit.css, kit.js← shared kit (copied from 0__dashboard-kit)
        ├── data/                 ← generated, git-ignored
        └── files/                ← generated, git-ignored (PDFs, images, zip)
```

No framework and no build step for the front end: plain HTML, CSS and JavaScript with hand-rolled SVG charts. `build_data.py` reads the zip in place (it never extracts it) with `openpyxl` and `python-docx`.

### Generated data

| File | Contents |
|---|---|
| `apps.json` | one record per app, merged from all four workbooks (≈100 fields each) |
| `notes.json` | `deletion-issues` and `deletion-completion-notes` sheets |
| `meta.json` | README text and category order |

## Run locally

All dashboards share one virtual environment at the workspace root (`1__publication-dashboards/.venv`). From the workspace root:

```bash
./dashboards.sh setup                 # once: create .venv and install requirements
./dashboards.sh build ieee_software-appstore-acc-del
./dashboards.sh serve ieee_software-appstore-acc-del          # → http://localhost:8602/
```

Without the helper script (also from the workspace root):

```bash
.venv/bin/python ieee_software-appstore-acc-del/dashboard/build_data.py
.venv/bin/python 0__dashboard-kit/serve.py 8602 ieee_software-appstore-acc-del/dashboard/site
```

Re-run the build whenever `data/Supplement Data.zip` changes. The page has to be served over HTTP (it fetches JSON), so opening `index.html` as a file will not work.

## Data notes

- Columns are mapped explicitly by letter in `build_data.py` (`SPEC`) because the sheets use merged two-row headers and summary rows (Count, Average, …). If a sheet's layout changes, update `SPEC`.
- Formula columns (#Steps, #Dark Patterns, #Info) use the cached values saved in the workbooks.
- Flags are kept as true / false / empty. Charts count `true` out of all 50 apps.
- App names in the notes sheets are mapped to the main list (`ALIASES`, e.g. Disney → DisneyLand).

## Editing

- Page content and charts: `site/app.js` (one render function per section).
- Title, subtitle, header links: `site/index.html`.
- Shared styles and chart code live in `0__dashboard-kit/` at the workspace root. Edit them there and run `0__dashboard-kit/sync-kit.sh` to copy them into every dashboard; don't edit `site/assets/` directly.
