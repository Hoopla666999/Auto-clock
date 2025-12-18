# auto-clock-one-dashboard

**Web admin dashboard (React)** — admin UI for shifts, repairs, parts and maps.

## Purpose
React-based admin dashboard to view daily shifts, inspect job/repair details, and manage inventory.

## Getting started
Prereqs: Node.js 18+, npm/yarn

```bash
cd auto-clock-one-dashboard
npm install
npm start
```

## Structure
- `src/pages` — `Dashboard`, `Shifts`, `Repairs`, `Fleet`, `Settings`
- `src/components` — `MapView`, `ShiftTable`, `RepairForm`, `PartsInventory`
- `src/services/ApiService.js` — backend integration

## Development
- `ShiftTable` shows daily shifts and flags; connect it to `/api/shifts`
- `MapView` visualizes job sites and tech locations

## CI
Includes a GitHub Actions workflow to run tests and lint on push/PR.

## License
MIT (see `LICENSE`)
