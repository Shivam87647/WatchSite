# WatchSite

A modern luxury watch website with a scroll-driven hero animation.

## Features
- **Scroll-driven Canvas Animation:** A sequence of images plays interactively as the user scrolls down the page.
- **Glassmorphic Design:** Sleek modern styling using CSS blur and semi-transparent layers.
- **Responsive Layout:** Works cleanly on both desktop and mobile views.

## Running Locally
To view the site locally, you can use any static file server.
For example, if you have Node installed:
```bash
npx http-server -p 8080
```
Then navigate to `http://localhost:8080` in your browser.

## Customization
- **Images:** You can replace the frames in `assets/frames/` with your own image sequence. Make sure to name them sequentially (e.g. `frame_000000.jpg`).
- **Styling:** The main styling is handled in `styles.css`.
- **Logic:** The scroll logic is handled in `app.js`.

