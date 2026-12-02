# Solomon Rise & Care Association — INTEX 2026F

Website for the Solomon Rise and Care Association (SR&C), built with Node.js, Express and EJS.
Section 4, Team 3.

## Running it locally

Requires Node.js 18 or newer.

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Environment variables

Set these in your shell or on the host. The app does not load a `.env` file yet; if you add one, it is git-ignored, so it won't be committed.

| Variable | Used for |
| --- | --- |
| `PORT` | Port the server listens on (default `3000`) |
| `SRCA_CONTACT_NAME` | Contact person's name shown on `/contact` |
| `SRCA_CONTACT_ROLE` | Contact person's role shown on `/contact` |
| `SRCA_CONTACT_EMAIL` | Contact person's email shown on `/contact` |

If the contact variables aren't set, the contact person block on `/contact` is hidden.

## Project layout

```
index.js              Express app and all routes
views/                EJS pages, one per route
views/partials/       Shared header.ejs and footer.ejs, included on every page
public/               Static files served as-is (CSS, JS, images)
  assets/             Site photos
  images/             Program photos
```

## Pages

| Route | View |
| --- | --- |
| `/` | `home.ejs` (`/home` redirects here) |
| `/about` | `about.ejs` |
| `/explore` | `explore.ejs` |
| `/explore-map` | `explore-map.ejs` |
| `/get-involved` | `get-involved.ejs` |
| `/donate` | `donate.ejs` |
| `/contact` | `contact.ejs` (form posts to `/inquiry`) |

## Conventions

- Change the nav or footer links in `views/partials/header.ejs` and `views/partials/footer.ejs`, not in each page.
- Name image files in lowercase with hyphens and no spaces (for example `water-tank-2.jpg`). Production servers treat `.JPG` and `.jpg` as different files.
