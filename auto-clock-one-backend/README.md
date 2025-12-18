# auto-clock-one-backend

**API + OCR + business logic + Paycom integration**

## Overview
This Express.js backend provides REST endpoints for authentication, shifts, OCR parsing, repairs, parts management, and Paycom export.

## Quick start

Prereqs: Node.js 18+, npm, MongoDB (or a configured DB)

Install & run:

```bash
cp .env.example .env # fill in DB/JWT and any API keys
npm install
npm run dev   # uses nodemon
```

## Environment variables
Copy `.env.example` to `.env` and provide DB connection strings and any API credentials (e.g., Paycom credentials).

## Project structure
- `server.js` — entry point
- `controllers/` — route handlers
- `models/` — Mongoose models
- `routes/` — Express routing
- `middleware/` — auth and error handling
- `utils/` — `ocrParser`, `paycomApi`, etc.

## APIs (examples)
- `POST /api/auth/register` — register user
- `POST /api/auth/login` — login and receive JWT
- `GET /api/shifts` — list shifts
- `POST /api/ocr/parse` — parse damage sheet image
- `GET/POST /api/repairs` — manage repairs
- `GET /api/paycom` — export or preview Paycom CSV

## Tests
Run unit tests:

```bash
npm test
```

## CI
A GitHub Actions workflow is included to run tests and lint on push/PR.

## License
MIT (see `LICENSE`)
