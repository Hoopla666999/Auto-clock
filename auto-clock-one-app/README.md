# auto-clock-one-app

**Mobile app (React Native)** — GPS tracking, drive time, job clocking, sheet scanning, and suggested repairs.

## Purpose
This repo contains the React Native mobile application used by technicians to clock in/out, capture job data, scan damage sheets (OCR), and view suggested repairs.

## Getting started
Prereqs: Node.js (16+), yarn or npm, React Native CLI (or Expo if you prefer).

Install:

```bash
cd auto-clock-one-app
npm install # or yarn
```

Run (Android):

```bash
npm run android
```

Run (iOS — macOS):

```bash
npm run ios
```

## Structure

- `App.js` — entry point
- `src/screens` — app screens (Home, Clock, Job, Scans)
- `src/components` — reusable UI components
- `src/services` — GPS, OCR, and API service wrappers
- `src/utils` — helper functions

## Development notes
- Use the `GPSService` to simulate location during development
- OCR scanning integrates with the backend `ocrParser` endpoint

## CI
A simple GitHub Actions workflow is included to run tests and lint.

## License
MIT (see `LICENSE`)
