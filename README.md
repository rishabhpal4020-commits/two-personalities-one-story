# Two Personalities, One Story 💗

A responsive, one-page anniversary website starter for a couple with contrasting personalities: one sentimental and thoughtful, the other playful and adventurous.

## Run locally
1. Download and unzip the project.
2. Open `index.html` in a browser. No build tools or installation required.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js`, and this README (keep them in the repository root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Your public website URL will appear in the Pages section.

## Personalize it
- Change the page title and text in `index.html`.
- Replace the personality descriptions with the couple's real traits.
- Update the sample timeline milestones in `index.html`.
- Set `anniversaryDate` in `script.js` using `YYYY-MM-DD`.
- Replace the three memory placeholder blocks with photos. One simple way is to add image files in `assets/` and replace each `.memory` block with an `<img>` element. Example:

```html
<div class="memory">
  <img src="assets/memory-1.jpg" alt="A favourite memory together">
  <small>our favourite day</small>
</div>
```

Then add this CSS:

```css
.memory img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

## Notes
- This is a static front-end template. It does not collect, store, or upload personal data.
- Use photos and personal details only with the couple's permission.
- The Google Fonts import requires an internet connection; system fonts will be used if unavailable.
