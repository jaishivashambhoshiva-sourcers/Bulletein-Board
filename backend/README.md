# Team Notice Board — Backend

Node.js / Express + MongoDB REST API and WebSocket server for the Team Notice
Board app (Avadeti Media). Structured by layer for predictability — every file
is findable in seconds.

## Tech stack

- **Express** — REST API
- **MongoDB + Mongoose** — data layer
- **Socket.IO** — realtime (new notices, live comments, presence, typing)
- **JWT + bcrypt** — auth
- **helmet, cors, morgan, express-rate-limit** — security & ops

## Folder structure

```
backend/
├── index.js              Entry point — Express + Socket.IO boot
├── .env.example          All config & API keys (copy to .env)
├── config/               Setup & connection code
│     env.js  db.js  constants.js (roles, permissions, approval rule)
├── models/               Mongoose schemas
│     User.js  Notice.js  Notification.js  Category.js
├── router/               URL → handler mapping (one file per resource)
│     auth  notices  users  categories  notifications  analytics  index
├── controller/           Business logic per route
├── services/             ONLY third-party calls
│     emailService.js (SendGrid)   pushService.js (FCM)
├── middleware/           Pre-handler checks
│     auth  permit  rateLimiter  errorHandler  requestLogger
├── helpers/              Pure utilities (jwt, password, response, validate)
├── websocket_router/     Socket handlers, kept separate from REST
│     io.js (emit helpers)   noticeSocket.js (connection events)
├── data/                 Seed data + seeding script
└── uploads/              User uploads (local fallback storage)
```

## Getting started

```bash
cd backend
cp .env.example .env       # then fill in the values (see below)
npm install
npm run seed               # populate demo users, categories, notices
npm run dev                # start API + WebSocket on http://localhost:4000
```

You need a running MongoDB — either local (`mongodb://127.0.0.1:27017`) or a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster. Put the connection string
in `MONGO_URI`.

After seeding, log in with any demo user, e.g. **`raj@avadeti.com` / `Password123!`**
(Director). Every seeded user shares the `SEED_DEFAULT_PASSWORD`.

## Required environment variables / API keys

All live in `.env` (see `.env.example`). Which ones you actually need:

| Variable | Required? | What it's for | Where to get it |
| --- | --- | --- | --- |
| `MONGO_URI` | **Yes** | Database connection | Local MongoDB or Atlas |
| `JWT_SECRET` | **Yes** | Signing auth tokens | Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `PORT`, `CLIENT_ORIGIN` | Recommended | Server port & CORS allow-list | Your own values |
| `SENDGRID_API_KEY`, `EMAIL_FROM` | Optional | Approval-decision emails | [SendGrid API keys](https://app.sendgrid.com/settings/api_keys) |
| `FCM_SERVER_KEY` | Optional | Push notifications | Firebase project → Cloud Messaging |
| `MAX_UPLOAD_BYTES` | Optional | Upload size cap | — |
| `SEED_DEFAULT_PASSWORD` | Optional | Password for seeded users | — |

The email and push services **gracefully stub out** (log to console) when their
keys are missing, so you can run the whole app locally with just Mongo + a JWT
secret.

## API reference

Base URL: `http://localhost:4000/api` · All responses use
`{ success, data, message? }`. Protected routes need `Authorization: Bearer <token>`.

### Auth
| Method | Path | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Create an account |
| POST | `/auth/login` | Public | Log in → `{ token, user }` |
| GET | `/auth/me` | Auth | Current user |
| PATCH | `/auth/preferences` | Auth | Update notification/display prefs |
| POST | `/auth/logout` | Auth | Set status offline |

### Notices
| Method | Path | Access | Description |
| --- | --- | --- | --- |
| GET | `/notices` | Auth | Feed. Query: `category, date, search, sort, status` |
| GET | `/notices/:id` | Auth | Single notice |
| POST | `/notices` | create | Create (auto-publish or routed to approval) |
| PUT | `/notices/:id` | author/moderate | Edit |
| DELETE | `/notices/:id` | delete | Remove |
| POST | `/notices/:id/acknowledge` | Auth | Toggle acknowledgement |
| POST | `/notices/:id/comments` | Auth | Add a comment |
| GET | `/notices/approvals/pending` | approve | Pending-approval queue |
| POST | `/notices/:id/decision` | approve | `{ decision: 'approved'\|'rejected' }` |

### Users / Categories / Notifications / Analytics
| Method | Path | Access | Description |
| --- | --- | --- | --- |
| GET | `/users` | Auth | Team roster |
| PATCH | `/users/status` | Auth | Update own presence |
| PATCH | `/users/:id/role` | admin | Change a user's role |
| GET | `/categories` | Auth | List categories |
| POST/PUT/DELETE | `/categories/:id?` | admin | Manage categories |
| GET | `/notifications` | Auth | Activity feed |
| PATCH | `/notifications/:id/read` | Auth | Mark read |
| GET | `/analytics/overview` | analytics | Read rate, category chart, engagement |
| GET | `/health` | Public | Liveness check |

### Permission matrix

| Permission | Director | HR | Admin | Manager | Team member |
| --- | :-: | :-: | :-: | :-: | :-: |
| create | ✓ | ✓ | — | ✓ | — |
| approve / moderate / analytics / admin | ✓ | — | ✓ | — | — |
| delete | ✓ | — | ✓ | — | — |
| pin | ✓ | ✓ | — | — | — |
| view / ack / comment | ✓ | ✓ | ✓ | ✓ | ✓ |

**Approval routing:** Director → always auto-publishes · HR → approval only for
`critical` · Manager → approval for `high` or `critical`.

## WebSocket events

Connect with `io('http://localhost:4000', { auth: { token } })`.

**Server → client:** `notice:created`, `notice:updated`, `notice:deleted`,
`comment:new`, `notification:new`, `comment:typing`
**Client → server:** `notice:join`, `notice:leave`, `comment:typing`

## Connecting the frontend

Point the React app at this API (e.g. `VITE_API_URL=http://localhost:4000/api`),
send the JWT as a Bearer header, and open a Socket.IO connection with the same
token for live updates. Wrapper functions belong in the frontend's `api/` layer.
