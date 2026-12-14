# Account Deletion Options in the App Store

Supplementary data (`data/Supplement Data.zip`) and its interactive dashboard (`dashboard/`).

## Where the dashboard runs

| | Address |
|---|---|
| **Local** | **http://localhost:8602/** (fixed port, always reused) |
| GitHub Pages | https://shristishrestha.github.io/Apple-AppStore-Account-Deletion-Policy/ (deployed from the `dashboard` branch, see [dashboard/DEPLOY.md](dashboard/DEPLOY.md)) |

## Run it locally

From the workspace root (`1__publication-dashboards/`), which has the shared venv:

```bash
./dashboards.sh setup                  # once: create .venv and install requirements
./dashboards.sh serve ieee_software-appstore-acc-del
```

`serve` builds the data from the zip the first time, then serves it at http://localhost:8602/. To rebuild after the zip changes:

```bash
./dashboards.sh build ieee_software-appstore-acc-del
```

In the Claude desktop app, the preview server for this dashboard is named `ieee_software-appstore-acc-del` in `.claude/launch.json`.

## More

- [dashboard/README.md](dashboard/README.md): sections, how it works, data notes
- [dashboard/DEPLOY.md](dashboard/DEPLOY.md): GitHub Pages checklist
