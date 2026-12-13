# Misteey's Birthday Universe ✦

A bespoke **Celestial Romance** birthday website built for **Misteey**, featuring an interactive **"My World" Earth** that crossfades to a second song and launches an infinite photo loop of her memories.

## What's Inside
- **Entrance Curtain**: Unlocks Song 1 cleanly on first tap.
- **"My World" Interactive Earth**: Clicking the rotating Earth crossfades into **Song 2** and opens a full-screen spotlight + endless marquee loop of all your photos.
- **Chapters of Your Sky**: Romantic chapters celebrating Misteey.
- **Interactive Heart Constellation**: 10 clickable stars revealing reasons you adore her.
- **Flippable Polaroid Memory Lane**: Scalable for dozens of photos, with category filters and a **"+ Preview Photos"** button to test photos directly from your device.
- **Wax-Sealed Love Letter**: Tap the wax seal to unfold your personal letter (where all your special memories live).
- **Interactive Birthday Cake**: Blow out all 5 candles to trigger chimes, fireworks, and launch a wish to the stars.
- **"Open When..." Capsules & Redeemable Birthday Coupons**: Saved in her browser when claimed.

## How to Add Your 2 Songs, Photos & Letter Later

1. **Add Your 2 Songs**:
   Create an `assets/` folder and add:
   - `assets/music-intro.mp3` (plays when she enters the site)
   - `assets/music-earth.mp3` (plays when she clicks the **"My World"** Earth)
   *(Until you add these MP3s, a built-in Web Audio music-box chime plays automatically!)*

2. **Add As Many Photos As You Want (10, 50, 200+)**:
   - **Fastest way (Automatic)**: Drop all your photos (`.jpg`, `.png`, `.webp`, etc., any filenames) into the `assets/photos/` folder, then run `sync-photos.ps1` in PowerShell:
     ```powershell
     .\sync-photos.ps1
     ```
     That automatically generates `photos-manifest.js` and loads every single photo into **both** Memory Lane and the **"My World" Earth Photo Loop**!
   - **Manual way**: Add filenames to `quickPhotoFiles` or detailed cards to `memories` in `data.js`.
   - **Live preview**: You can also click **"+ Preview Photos"** right on the webpage to select dozens of photos from your computer immediately!

3. **Customize Your Name & Final Letter**:
   - Open `data.js`, replace `yourName: "Yours Forever"` with your name, and paste your final letter into `letter.paragraphs`.

## Publish Free on GitHub Pages
1. Push this folder to a GitHub repository (`index.html` at the root).
2. Go to **Settings → Pages → Deploy from `main` branch (`/root`)**.
3. Open your live link on both phone and laptop to test before sending it to Misteey!
