# Unyson+ Templates

Free WordPress templates built on [Unyson+](https://www.unysonplus.com), with live previews, at
**https://templates.unysonplus.com/**.

Each template is a complete site (pages, header, footer, colours, fonts, photos and logo). Open its live
preview here, download its `.zip` from this repo's Releases, and import it in wp-admin under
**Unyson+ › Template Library › Starter Sites**.

## What is in this repo

| Path | What it is |
|---|---|
| `index.html` | The gallery. |
| `catalog.json` | Every template's details and download address, for WordPress and other tools. |
| `<slug>/` | One template's static preview: its pages, its own CSS and its photos. |
| `_shared/<label>/` | The Unyson+ plugin, theme and WordPress files the previews use, stored once per Unyson+ version and shared by every template built on it. A newer version gets a new folder, so older previews never change. |
| `_gallery/` | The gallery's own pictures. |

The previews are the HTML WordPress actually renders for each template, saved with the files it uses.
There is no server behind them, so forms show a "preview only" message instead of sending.

The template zips are attached to the Releases (`<slug>-v<version>`), not stored in the repo.
