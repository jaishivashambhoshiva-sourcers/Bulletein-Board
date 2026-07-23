# Team Notice Board — React Frontend

A role-aware internal communication app for **Avadeti Media**, built as a React
single-page app. This is a faithful React port of the reference prototype, with
the dark luxury aesthetic (gold on deep charcoal, Playfair Display + Inter) and
all 9 screens from the specification.

## Tech stack

- **React 18** + **Vite** (fast dev server, instant HMR)
- Global state via **React Context + `useReducer`** (no external state library)
- Plain CSS with design tokens (CSS custom properties)
- Tabler Icons (webfont) + Google Fonts

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

On first load you land on the **login screen** — pick a role and sign in (any
email/password is accepted in this demo build). The role you choose drives the
whole app's permissions.

## Project structure

Organised by layer so any screen or component is findable in seconds:

```
src/
├── screens/        Full pages (one file per screen)
│     Login, Dashboard, Feed, NoticeDetail, CreateNotice,
│     Approvals, Notifications, Analytics, Admin, Profile
├── components/     Reusable UI pieces
│     Sidebar, Header, Avatar, Badge, ProgressBar, NoticeCard, Calendar
├── constants/      App-wide static values
│     colors.js, permissions.js, categories.js
├── api/
│   └── data/       Seed/mock data (what the API will eventually return)
│         notices.js, team.js, notifications.js
├── helpers/        Pure utility functions (no side effects)
│     date.js, notice.js
├── context/        Central state — the brain of the app
│     AppContext.jsx  (reducer + action creators + role guard)
├── App.jsx         App shell + screen router
├── main.jsx        React entry point
└── index.css       Theme tokens + all component styles
```

Layer rules (per the team's frontend conventions):

- **Screens** live only in `screens/` — if UI repeats across screens it moves to `components/`.
- **Data** lives in `api/data/` — the same shape a real API response would have.
- **Constants** hold anything static used in more than one place (colours, permissions, categories).
- **Helpers** are pure functions only — never touch state or the network.

## Roles & permissions

| Permission     | Director | HR | Admin | Manager | Team member |
| -------------- | :------: | :-: | :---: | :-----: | :---------: |
| Create notices | ✓ | ✓ | — | ✓ | — |
| Approve        | ✓ | — | ✓ | — | — |
| Analytics      | ✓ | — | ✓ | — | — |
| Admin panel    | ✓ | — | ✓ | — | — |
| View / ack / comment | ✓ | ✓ | ✓ | ✓ | ✓ |

Use the **role switcher** pills at the bottom of the sidebar to preview the app
as any role — navigation and screen access update instantly, and if the current
screen becomes inaccessible you're redirected to the dashboard.

### Approval routing

- **Director** — everything auto-publishes
- **HR** — critical priority needs approval
- **Manager** — high or critical priority needs approval

## Features

- **Dashboard** — stats, pinned notices, team roster, mini calendar
- **Notice feed** — category pills + calendar date filter + search + sort, date-grouped
- **Notice detail** — full content, live acknowledge toggle, working comment thread
- **Create notice** — dynamic approval warning, validation, success state
- **Approvals** — approve/reject queue with visual feedback
- **Notifications** — type-coded, clickable activity feed
- **Analytics** — read-rate stats, category bar chart, engagement table
- **Admin panel** — user role editing, category management, moderation queue
- **Profile** — notification + display preference toggles
- **Responsive** — sidebar collapses to icons and grids stack below 900px
