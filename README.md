# Game Walkthroughs

A small hub for game walkthrough guides:

- [FF7 Rebirth checklist](rebirth/) — every chapter, all 36 side quests and the regional completion grid
- [Final Fantasy Resonance field guide](resonance/) — eight chapters plus the post-game, pickups, Tablet Shards, bosses, tips and choices

Live site: <https://brandondickey.github.io/gamewalkthroughs/>

## Structure

- `index.html` — hub page linking to both guides
- `rebirth/index.html` — self-contained FF7 Rebirth checklist
- `resonance/index.html` and `resonance/assets/` — Final Fantasy Resonance field guide
- `.nojekyll` — tells GitHub Pages to serve the files directly

## Local preview

Serve the repository root with any static file server:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4173/>.

## Notes

The older `brandondickey.github.io/ff7-rebirth-checklist/` address now redirects to this hub. Progress is saved in each browser with `localStorage` and is not sent to a server.
