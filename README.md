# Habitly

A minimal habit tracker with streaks and a 12-week GitHub-style activity heatmap. Built with vanilla HTML, CSS, and JavaScript.

## Features

- ➕ Add habits with a custom color and remove them when needed
- ✅ Check off habits for the current day
- 🔥 Automatic streak calculation (skips today if not yet completed)
- 📊 12-week heatmap that darkens as more habits are completed
- 💾 Everything persists in `localStorage`

## Run locally

Open `index.html` directly or run `python3 -m http.server 8000`.

## How streaks work

The streak counts consecutive completed days ending yesterday (or today if you've already checked in), so a habit isn't "broken" until the day is over.

## License

MIT © Tejas Garad
