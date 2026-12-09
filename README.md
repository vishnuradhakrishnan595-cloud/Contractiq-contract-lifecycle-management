# ContractIQ

ContractIQ is a complete browser-based Contract Lifecycle Management (CLM) demo application.

## Features
- Contract CRUD, search, filters, sorting, and details
- Approval workflows, comments, and history
- Contract templates and party/vendor management
- Renewal and expiration calendar
- Analytics, activity logs, and notifications
- JSON export/import and reset/clear controls
- Persistent LocalStorage data and realistic demo records
- Responsive desktop, tablet, and mobile layouts

## Technology
HTML5, Tailwind CSS CDN, Vanilla JavaScript ES6+, Browser LocalStorage, Lucide Icons CDN.

## Run
Open `index.html` directly in a modern browser, or serve the folder with any static server:

```bash
cd ContractIQ
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Data
The app initializes demo data once and stores it under namespaced keys in LocalStorage. Refreshing does not reset data. Settings can export all data as JSON, validate/import it, reset demo data, or clear application data.

## Folder structure
- `assets/` — Logo assets
- `css/` — Application styles
- `js/` — Modular vanilla JavaScript modules
- `index.html` — Application shell

## Future improvements
- Server-backed authentication and authorization
- Real document storage and e-signature integrations
- Workflow automation and role-based approvals
- Advanced reporting and scheduled exports
