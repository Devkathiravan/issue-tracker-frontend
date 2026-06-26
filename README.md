# 🐛 Issue Tracker — Frontend

React + Vite frontend for the Unico Connect Issue Tracker.

## Quick Start

```bash
npm install
npm run dev
```

Opens at **http://localhost:3000** — requires backend on port 8080.

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Issue list, status cards, filters, search, CSV export |
| Kanban | `/kanban` | Drag-and-drop status board |
| Analytics | `/analytics` | Charts, heatmaps, workload bars |
| New Issue | `/create` | Create issue form with validation |
| Issue Detail | `/detail` | View, update status, comment, delete |

## API Connection

Configured in `src/services/api.js`:
```js
baseURL: "http://localhost:8080/api"
```

## Tech

- React 18 + Vite
- Tailwind CSS
- Axios
- No external chart library — all visualizations are pure CSS/SVG
