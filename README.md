# UK Energy – Frontend

UI showing the UK energy mix and the optimal EV charging window.

## Stack
Next.js (App Router) + TypeScript, Tailwind CSS, Recharts, Vitest + React Testing Library.

## Features
- Three pie charts of the energy mix (today, tomorrow, day after), each with
  the clean energy share.
- Charging-length form (1–6h) returning the optimal window: start, end and
  average clean energy percentage.
- Loading skeletons and a notice while the free server wakes up.

## Run locally
```bash
npm install
npm run dev    # http://localhost:3001
npm test
```
Requires the backend running (default http://localhost:3000).

## Environment variables
- `NEXT_PUBLIC_API_URL` – backend URL. Set in `.env.local` for local dev.

## Deploy
Static export (`output: "export"`), hosted on Render as a Static Site.
Build: `npm run build`, publish directory: `out`.

## Links
- Backend repo: [LINK]
- Live app: [LINK]