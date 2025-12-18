# auto-clock-one-integration-scripts

**Automation scripts** — exports, cron syncs, and notifications.

## Purpose
Scripts to generate Paycom CSVs, sync with external services, and send email notifications.

## Getting started

```bash
cd auto-clock-one-integration-scripts
npm install
node paycomCsvGenerator.js
```

## Files
- `paycomCsvGenerator.js` — create Paycom-ready CSV exports
- `cronSync.js` — scheduled synchronization tasks
- `emailNotifier.js` — send alerts for missing/failed exports

## CI
Node.js workflow included to run tests and lint.

## License
MIT (see `LICENSE`)
