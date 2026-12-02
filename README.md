# Solomon Rise & Care Association — INTEX 2026F

Website, staff admin site, and offline field app for the Solomon Rise and Care Association (SR&C), built with Node.js, Express, EJS, and PostgreSQL (Knex). Section 4, Team 3.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
SESSION_SECRET="replace-with-a-long-random-value" npm start
```

Then open http://localhost:3000. Pages that don't use the database work without one. `/health/db` and the field app sync need PostgreSQL (see below).

Demo staff accounts (all use MFA code `123456`):

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@srca.org` | `admin123` |
| Editor | `editor@srca.org` | `editor123` |
| Viewer | `viewer@srca.org` | `viewer123` |

These credentials and the in-memory session store are for local demonstration only. Replace them with a credential store, production session store, HTTPS, and a managed secret before launch. `srca_role` and `srca_last_pillar` demonstrate cookie use; authorization is enforced using the server-side session role.

## Environment variables

The app does not load a `.env` file; set these in your shell or as Elastic Beanstalk environment properties.

| Variable | Used for |
| --- | --- |
| `PORT` | Port the server listens on (default `3000`) |
| `SESSION_SECRET` | Signs the session cookie. Required in production |
| `DB_SECRET` | On AWS: the Secrets Manager JSON (`srca/db-credentials`) with `username`, `password`, `host`, `port`, `dbname` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Local database, used when `DB_SECRET` isn't set (defaults: `localhost`, `5432`, `postgres`, none, `srca`) |
| `DB_SSL` | `true`/`false` to override the SSL guess (SSL is on for any non-local host) |
| `FIELD_STAFF_ID` | Staff ID credited for field app entries until field staff sign in (default `3`) |
| `SES_REGION` | AWS SES region for inquiry emails (default `ap-southeast-2`) |
| `SRCA_CONTACT_NAME`, `SRCA_CONTACT_ROLE`, `SRCA_CONTACT_EMAIL` | Contact person shown on `/contact` (block is hidden if unset) |

## Project layout

```
index.js              Express app setup and public page routes
db.js                 Shared Knex connection (Secrets Manager on AWS, DB_* locally)
fieldEntries.js       POST /api/field-entries: field app sync endpoint
routes/srca.js        Sign-in + MFA, member accounts, inquiries, admin CRM, CSV export, /our-work
routes/inquiry-options.js  Inquiry topics and allowed source pages
views/                EJS pages, one per route
views/partials/       head.ejs, nav.ejs and footer.ejs, shared by the pages
public/               Static files served as-is (CSS, JS, images)
  field/              Offline field app (PWA): index.html, sw.js, manifest, icons
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home (`/home` redirects here) |
| `/about`, `/explore`, `/explore-map`, `/get-involved`, `/donate`, `/our-work` | Public pages |
| `/contact` | Contact + inquiry form (posts to `/inquiry`) |
| `/signin` | Staff (with MFA) and member sign-in |
| `/account` | Member account |
| `/admin` | Staff CRM: inquiries, field entry review, CSV export (admin only) |
| `/field/` | Offline field app |
| `/api/field-entries` | Field app sync (POST) |
| `/health/db` | Checks the database connection |

## Data still in memory

Field entries shown in the admin site, businesses, and inquiries still live in `routes/srca.js`. They reset when the server restarts. Search that module for `TODO: Replace with Knex PostgreSQL query` when wiring them to the database. The field app sync (`fieldEntries.js`) already writes to the `field_entry` table.

## Try the inquiry workflow

Open `/contact`, choose a topic, and submit a sample inquiry. Then sign in at `/signin` as staff and check the CRM inquiry list on `/admin`. Use All pillars to see new inquiries, or choose Unassigned. Use sample contact information for local testing.

## Conventions

- Change nav links in `views/partials/nav.ejs` and footer links in `views/partials/footer.ejs`, not in each page.
- Name image files in lowercase with hyphens and no spaces (for example `water-tank-2.jpg`). Production servers treat `.JPG` and `.jpg` as different files.
- When you change the field app, bump `CACHE_NAME` in `public/field/sw.js` so phones pick up the new version.
