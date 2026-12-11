# Leonida map

An offline map of Grand Theft Auto VI's Leonida: 5,237 pins across 57 categories —
events, collectibles, gang locations and loot — plus a Mysteries section where every
statement is quoted from a linked source.

**Live:** https://testgpt555.github.io/leonida-8da7a8d93c/


## What this is

- A single self-contained page (`index.html`). Map imagery, data and code are embedded;
  nothing loads from a third party.
- Installable: open it on a phone and use *Add to Home Screen*. A service worker keeps
  it working offline, including the zoomed-in detail tiles.
- Map tiles and geo data: [gtadb.org](https://gtadb.org) contributors, **CC BY 4.0**.
- Pin data and event text: [GTABase](https://www.gtabase.com/gta-6/map/), quoted with a
  link per entry.

## Honesty

- Coordinates are published as reported, not adjusted.
- 58 pins are flagged "needs review" where an automated check found a contradiction.
- Every quote is verified against its source at build time; the build fails if one drifts.
- Theories appear only where a cited publication states one, labelled as interpretation.

Unofficial fan project. GTA VI is a trademark of Take-Two Interactive; not affiliated
with Rockstar Games.
