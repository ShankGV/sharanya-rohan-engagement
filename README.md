# Sharanya & Roshan — Engagement Invitation

A lightweight, responsive invitation website for Sharanya and Roshan's engagement celebration.

## Event

- **Date:** Wednesday, 27 January 2027
- **Time:** 7:00 PM India Standard Time (UTC+05:30)
- **Venue:** DSR Function Hall, Kadapa, Andhra Pradesh, India

## Personalised invitations

Add a guest's name in the `to` query parameter:

```text
https://shankgv.github.io/sharanya-roshan-engagement/?to=Shankara
```

The name is read as URL-encoded text and inserted into the page as text, not HTML. Without a `to` parameter, the page displays the general invitation.

## Run locally

No build step, package manager, or dependencies are required. Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Deploy

The site is hosted at [shankgv.github.io/sharanya-roshan-engagement](https://shankgv.github.io/sharanya-roshan-engagement/). GitHub Pages is configured to use GitHub Actions. Every push to `main` runs `.github/workflows/pages.yml`, which uploads the static site and deploys it with the official GitHub Pages actions. A manual run is also available from the Actions tab.

To host this repository under a different URL, update the canonical Open Graph URL in `index.html` and the example address above.
