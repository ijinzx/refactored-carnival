# MSWDO CARES — San Pascual, Batangas

Interactive front-end prototype for **MSWDO CARES** in **San Pascual, Batangas**, covering walk-in visitor logging, client master records, Digital Intake (GIS), AICS assistance approvals, monthly ITCR reporting, RBAC user/audit logs, and backup/recovery workflows.

## Project Structure

```text

## Run with SQLite persistence

Python 3.9 or newer is required; the server uses only Python's standard library.

1. From this folder, run `python server.py`.
2. Open `http://127.0.0.1:8000` in a browser.
3. Use an active demo account and the prototype password `mswdo2026`, or choose **Demo roles**.

On first start, the prototype's sample state is saved to `data/mswdo_cares.sqlite3`. Later edits are saved to that local SQLite database as a JSON state snapshot. If the page is opened directly as a file or the server is unavailable, the app falls back to browser `localStorage`.

This is a local demonstration prototype, not a production system. The sample people and records are fictional. Do not enter real client personal information: the demo has no production authentication, authorization, or server hardening.text
mswdo-cares/
├── index.html
├── about.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── data.js
    ├── core.js
    ├── views.js
    └── app.js
    