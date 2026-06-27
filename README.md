<div align="center">
  <h1>⌚ Atrium 57 | Luxury Automatic Watch</h1>
  <p><strong>A modern, high-performance scroll-driven web experience for a luxury timepiece.</strong></p>
  
  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
    <img src="https://img.shields.io/badge/Canvas-Performance-brightgreen?style=for-the-badge" alt="Canvas API">
  </p>
</div>

---

## 🌟 Overview

The **WatchSite** project is a state-of-the-art frontend showcase designed to mimic the premium feel of high-end luxury watch brands. 

Instead of static images or generic videos, it utilizes a highly optimized **HTML5 `<canvas>` rendering engine** synced to the user's scroll position. As you scroll down the page, 240 high-resolution frames of the watch's movement are seamlessly scrubbed through, giving the user direct, tactile control over the product exploration.

## ✨ Key Features

- **🚀 Scroll-Driven Canvas Animation:** Smooth, performant image sequence playback linked directly to the scrollbar, avoiding heavy video loading times.
- **💎 Premium Glassmorphism:** Clean, translucent header designs utilizing CSS `backdrop-filter` for a modern aesthetic.
- **⚡ Advanced Preloading:** Intelligent JavaScript preloading strategy that only fetches frames near the user's current scroll radius to save bandwidth while maintaining 60fps smoothness.
- **📱 Responsive Typography & Layout:** Meticulously crafted layout that scales beautifully across mobile, tablet, and widescreen desktop monitors.

## ⚙️ How It Works

The core of the interaction relies on syncing the window's scroll progress to a specific frame out of a 240-frame sequence. 

```mermaid
graph LR
    A[User Scrolls] --> B(Calculate Scroll Progress 0.0 - 1.0)
    B --> C{Determine Target Frame}
    C --> D[Preload Nearby Frames]
    C --> E[Render to Canvas Context]
```

## 🛠️ Quick Start

Want to run this locally? It's completely vanilla HTML/CSS/JS with zero build steps required.

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/WatchSite.git
   ```
2. Navigate to the project directory:
   ```bash
   cd WatchSite
   ```
3. Start a local server. If you have Node.js installed, use `npx`:
   ```bash
   npx http-server -p 8080
   ```
4. Open your browser and navigate to `http://localhost:8080`

## 🎨 Customization

To repurpose this site for your own product:
1. Generate your own image sequence (e.g., 240 frames) from a 3D render (Blender, Cinema4D, etc.) or a video.
2. Place the frames in the `assets/frames/` directory.
3. Name them sequentially: `frame_000000.jpg` through `frame_000239.jpg`.
4. Update the `FRAME_COUNT` variable in `app.js` if you have a different number of frames.

---
<div align="center">
  <i>Engineered for elegance. Crafted for performance.</i>
</div>
