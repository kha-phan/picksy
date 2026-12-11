# Picksy

**Less deciding. More living.**

Picksy is a lightweight, Vietnamese-first decision helper for everyday choices: what to eat, what to drink, and where to go.

## Phase 1 — Web MVP

This first version is intentionally static and dependency-free:

- Mobile-first responsive interface.
- Three decision modes: **Ăn gì?**, **Uống gì?**, and **Đi đâu?**
- Filters for budget, available time, and mood.
- A shortlist of up to three recommendations with a short explanation.
- A random final pick from the shortlist.
- Save/unsave ideas in browser local storage.
- Light and dark themes with a remembered preference.
- Optional area entry or browser geolocation (only after the user taps the location button).
- Google Maps search links for recommendations and an official GrabFood entry point for food/drink ideas.
- Animated final-pick dialog with a blurred backdrop.
- No sign-in, backend, AI, API key, or paid service required.

### Run locally

Because this is a static website, no build step is needed.

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

### Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Wait for GitHub Pages to publish the site. The URL will be shown in the Pages settings.

### Project structure

- `index.html` — page structure and content.
- `styles.css` — visual system and responsive layouts.
- `app.js` — sample recommendation catalogue, filters, shortlist, and local favourites.

## Product notes

- Recommendation data is a curated sample catalogue embedded in `app.js`. It is not live restaurant, venue, inventory, or opening-hours data.
- Price ranges are illustrative estimates, not verified quotes.
- Live venue data, verified prices/opening hours, direct restaurant ordering, group voting, accounts, analytics, and payments remain out of scope. Maps links open a search query, not a verified venue listing. GrabFood opens its official Vietnam entry page; the user still chooses the restaurant and item inside Grab.
- Favourites are stored only in the current browser using local storage. Clearing browser data will clear them.

## Next validation questions

1. Can a first-time user reach a satisfying choice in under 30 seconds?
2. Do the three recommendations feel meaningfully different and relevant?
3. Which filter is most useful: budget, time, or mood?
4. Does the user want a shortlist, or do they prefer one decisive answer?
5. Which mode brings people back most often?

## License

No license has been added yet. All rights reserved by the repository owner unless a license is added.
