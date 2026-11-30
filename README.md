# BerberApp — Frontend

A responsive web application for discovering barber shops, booking appointments and managing barber shop operations.

[Backend repository](https://github.com/tarikayvz/berber-backend)

## User experiences

| Role | Capabilities |
| --- | --- |
| Customer | Discover shops, book and cancel appointments, view notifications and submit shop applications. |
| Shop owner | Manage shops, services, employees, schedules, leave requests and appointments. |
| Employee | View dashboard statistics, manage assigned appointments and request leave. |
| Administrator | Review shop applications and inspect audit logs. |

## Technology stack

React, TypeScript, Vite, React Router, TanStack Query, Zustand, Axios, Vitest, Testing Library, Playwright, Docker and Nginx.

## Architecture

```mermaid
flowchart LR
    Browser --> Routes[Role-protected routes]
    Routes --> Pages[Pages and features]
    Pages --> Query[TanStack Query]
    Query --> Axios[Axios API client]
    Store[Zustand session store] --> Axios
    Axios --> API[Spring Boot REST API]
```

The frontend includes responsive layouts, light and dark themes, role-based navigation, in-memory authentication state, token refresh handling and notification polling. Server-side authorization remains the responsibility of the backend.

## Local development

Prerequisites: Git, Node.js 24, npm and a running backend on port 8081.

```bash
git clone https://github.com/tarikayvz/berber-frontend.git
cd berber-frontend
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). The development proxy forwards `/api` requests to the backend. Follow the backend README to configure its database and environment variables.

## Build and tests

```bash
npm run build
npm run lint
npx vitest run
npx playwright install chromium
npx playwright test
```

Stop any existing Vite process if the Playwright test server cannot start. The reported local run passed 12 Vitest tests and 7 Playwright tests. Together with the backend regression run, the project has 2,750 reported successful automated tests; these are not live CI results or a coverage measurement.

## Docker

Clone the backend and frontend into sibling directories named `berber-backend` and `berber-frontend`. Configure the backend `.env` using its example file. From the backend directory run:

```bash
docker compose -f compose.yaml -f compose.frontend.yaml up -d --build --wait
```

Open http://localhost:8080. Nginx serves the compiled SPA and proxies `/api` to the backend container. The default port binding is local-only.

## Project status

Local build, lint, automated tests and Docker checks have been reported successful. Production deployment and public hosting are pending. Screenshots and a live demo are not yet included.
