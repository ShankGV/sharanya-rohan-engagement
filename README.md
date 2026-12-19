# Sharanya & Roshan — Engagement Invitation

A cinematic, mobile-first invitation for Sharanya and Roshan's engagement, with an interactive ribbon-and-seal envelope, guest personalization, countdown, venue directions, calendar integration and sharing.

## Event

- **Date:** Wednesday, 27 January 2027
- **Time:** 7:00 PM India Standard Time (UTC+05:30)
- **Venue:** DSR Function Hall, Kadapa, Andhra Pradesh, India

## Personalised invitations

Add a guest's name in the `to` query parameter. After the repository has been renamed to `ShankGV.github.io`, personalised invitations use the account-level URL:

```text
https://shankgv.github.io/?to=Shankara
```

Spaces and other URL characters can be percent-encoded, for example `?to=Shankara%20Reddy`. Names are inserted as text, not HTML. Without a `to` parameter, the page displays a general invitation.

## Event configuration

Edit the `INVITATION` object near the top of `script.js` to update the names, event time, timezone, duration, venue, or directions query. The event start uses an ISO timestamp in UTC (`2027-01-27T13:30:00Z`), which is 7:00 PM in `Asia/Kolkata`.

## Run locally

No build step, package manager, or dependencies are required. Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Deploy and root URL

GitHub Pages is configured to deploy with GitHub Actions. Every push to `main` runs `.github/workflows/pages.yml`, which uploads this static site and deploys it with the official GitHub Pages actions. The workflow then checks that the live HTML, stylesheet, script and favicon return successfully. A manual run is also available from the Actions tab. The same workflow deploys the site from the repository root.

To serve the site at `https://shankgv.github.io/`, an owner must rename this repository to **`ShankGV.github.io`**:

1. Open [the repository's Settings → General](https://github.com/ShankGV/sharanya-roshan-engagement/settings).
2. Under **Repository name**, change `sharanya-roshan-engagement` to `ShankGV.github.io` and confirm the rename.
3. Keep GitHub Pages set to **GitHub Actions**. The next push to `main` will deploy to the account-level Pages domain.

This session's GitHub App could not rename the repository (GitHub returned `403 Resource not accessible by integration`), so the repository remains named `sharanya-roshan-engagement` until an owner completes that step. The current repository Pages URL is `https://shankgv.github.io/sharanya-roshan-engagement/`; the root URL and canonical metadata are prepared for the rename.
