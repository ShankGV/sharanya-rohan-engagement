# Sharanya & Rohan — Engagement Invitation

A cinematic, mobile-first invitation for Sharanya and Rohan's engagement, with an interactive ribbon-and-seal envelope, English, Telugu and Kannada translations, guest personalization, countdown, venue directions, calendar integration and sharing.

## Event

- **Date:** Wednesday, 27 January 2027
- **Time:** 7:00 PM
- **Venue:** DSR Function Hall, Kadapa, Andhra Pradesh, India

## Personalised invitations

Add a guest's name in the `to` query parameter:

```text
https://shankgv.github.io/sharanya-roshan-engagement/?to=Shankara
```

Spaces and other URL characters can be percent-encoded, for example `?to=Shankara%20Reddy`. The selected language can be shared with `&lang=te` or `&lang=kn`. Names are inserted as text, not HTML. Without a `to` parameter, the page displays a general invitation.

## Event configuration

Edit the `INVITATION` object near the top of `script.js` to update the names, local event time, timezone, duration, venue, or directions query. The configured local date and time are converted using `Asia/Kolkata` for countdown and calendar calculations.

## Run locally

No build step, package manager, or dependencies are required. Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Deploy

GitHub Pages is configured to deploy with GitHub Actions. Every push to `main` runs `.github/workflows/pages.yml`, which uploads this static site and deploys it with the official GitHub Pages actions. The workflow then checks that the live HTML, stylesheet, script and favicon return successfully. A manual run is also available from the Actions tab. The same workflow deploys the site from the repository root.

The live site is hosted at [shankgv.github.io/sharanya-roshan-engagement](https://shankgv.github.io/sharanya-roshan-engagement/). Repository-relative assets are referenced with relative paths so the invitation works under this Pages subpath.

Telugu and Kannada fonts are bundled from the Noto project under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt`.
